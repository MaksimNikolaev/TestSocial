import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';
import { PostCard } from '../posts/PostCard';
import styles from './FeedPage.module.css';

type FilterType = 'all' | 'subscriptions';

export const FeedPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  const navigate = useNavigate();

  const currentUserId = useAppSelector((state) => state.auth.currentUserId);
  const postsEntities = useAppSelector((state) => state.posts.entities);
  const postsIds = useAppSelector((state) => state.posts.ids);
  const usersEntities = useAppSelector((state) => state.users.entities);

  const filteredPosts = useMemo(() => {
    const list = postsIds.map((id) => postsEntities[id]).filter(Boolean);

    if (filter === 'all' || !currentUserId) {
      return list.sort((a, b) => b.createdAt - a.createdAt);
    }

    const currentUser = usersEntities[currentUserId];
    if (!currentUser) return [];

    const followingIds = new Set(currentUser.following);
    followingIds.add(currentUserId);

    return list.filter((post) => followingIds.has(post.userId)).sort((a, b) => b.createdAt - a.createdAt);
  }, [postsIds, postsEntities, filter, currentUserId, usersEntities]);

  const handleProfileClick = () => {
    if (currentUserId) navigate(`/profile/${currentUserId}`);
  };

  return (
    <div className={styles.feedPage}>
      <div className={styles.feedControls}>
        <button className={filter === 'all' ? styles.active : ''} onClick={() => setFilter('all')}>
          Все посты
        </button>
        <button
          className={filter === 'subscriptions' ? styles.active : ''}
          onClick={() => setFilter('subscriptions')}
        >
          Подписки
        </button>
        <button className={styles.profileBtn} onClick={handleProfileClick}>
          В профиль
        </button>
      </div>
      <div className={styles.feedList}>
        {filteredPosts.length === 0 ? (
          <p>Постов нет</p>
        ) : (
          filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} author={usersEntities[post.userId]} />
          ))
        )}
      </div>
    </div>
  );
};
