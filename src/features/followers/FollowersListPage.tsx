import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';
import styles from './FollowersListPage.module.css';

export const FollowersListPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(5);

  const usersEntities = useAppSelector((state) => state.users.entities);
  const profileUser = id ? usersEntities[id] : undefined;

  const listType = location.state?.type || 'followers';
  const userIds = profileUser
    ? listType === 'followers'
      ? profileUser.followers
      : profileUser.following
    : [];

  const visibleUsers = useMemo(() => {
    return userIds.slice(0, visibleCount);
  }, [userIds, visibleCount]);

  const hasMore = visibleCount < userIds.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  const handleUserClick = (userId: string) => {
    navigate(`/profile/${userId}`);
  };

  const handleBack = () => {
    if (id) navigate(`/profile/${id}`);
  };

  if (!profileUser) {
    return <div className={styles.followersListPage}>Пользователь не найден</div>;
  }

  return (
    <div className={styles.followersListPage}>
      <button className={styles.backButton} onClick={handleBack}>
        Назад
      </button>

      <h2>
        {listType === 'followers' ? 'Подписчики' : 'Подписки'}: {profileUser.name}
      </h2>

      <div className={styles.usersList}>
        {visibleUsers.map((userId) => {
          const user = usersEntities[userId];
          if (!user) return null;
          return (
            <div key={user.id} className={styles.userItem} onClick={() => handleUserClick(user.id)}>
              {user.name}
            </div>
          );
        })}
      </div>

      {hasMore && (
        <button className={styles.loadMoreButton} onClick={handleLoadMore}>
          Загрузить ещё
        </button>
      )}
    </div>
  );
};
