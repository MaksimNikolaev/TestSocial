import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleFollow, updateUser } from '../users/UsersSlice';
import { addPost } from '../posts/PostsSlice';
import { logout } from '../auth/AuthSlice';
import { PostCard } from '../posts/PostCard';
import styles from './ProfilePage.module.css';

export const ProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();

  const currentUserId = useAppSelector((state) => state.auth.currentUserId);
  const usersEntities = useAppSelector((state) => state.users.entities);
  const postsIds = useAppSelector((state) => state.posts.ids);
  const postsEntities = useAppSelector((state) => state.posts.entities);

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [showPostForm, setShowPostForm] = useState(false);
  const [postContent, setPostContent] = useState('');

  const profileUser = id ? usersEntities[id] : undefined;
  const isOwnProfile = currentUserId === id;

  const userPosts = useMemo(() => {
    if (!id) return [];
    return postsIds
      .map((pid) => postsEntities[pid])
      .filter((p) => p && p.userId === id)
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [id, postsIds, postsEntities]);

  const fromFollowersList = location.state?.from === 'followers';

  const handleNameClick = () => {
    if (isOwnProfile && profileUser) {
      setEditName(profileUser.name);
      setIsEditing(true);
    }
  };

  const handleNameSave = () => {
    if (profileUser && editName.trim().length > 0) {
      dispatch(updateUser({ ...profileUser, name: editName.trim() }));
    }
    setIsEditing(false);
  };

  const handleToggleFollow = () => {
    if (currentUserId && id) {
      dispatch(toggleFollow({ followerId: currentUserId, targetId: id }));
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/auth');
  };

  const handleCreatePost = () => {
    if (currentUserId && postContent.trim()) {
      dispatch(
        addPost({
          id: Date.now().toString(),
          userId: currentUserId,
          content: postContent.trim(),
          createdAt: Date.now(),
        })
      );
      setPostContent('');
      setShowPostForm(false);
    }
  };

  const handleFollowersClick = () => {
    if (id) navigate(`/profile/${id}/followers`, { state: { type: 'followers' } });
  };

  const handleFollowingClick = () => {
    if (id) navigate(`/profile/${id}/following`, { state: { type: 'following' } });
  };

  const handleBack = () => {
    if (fromFollowersList) {
      navigate(-1);
    } else {
      navigate('/feed');
    }
  };

  if (!profileUser) {
    return <div className={styles.profilePage}>Пользователь не найден</div>;
  }

  return (
    <div className={styles.profilePage}>
      <div className={styles.profileHeader}>
        <button className={styles.backButton} onClick={handleBack}>
          {fromFollowersList ? 'Назад' : 'В ленту'}
        </button>

        <div className={styles.profileNameSection}>
          {isEditing ? (
            <div className={styles.editNameForm}>
              <input
                className={styles.nameInput}
                value={editName}
                onChange={(e) => setEditName(e.target.value.slice(0, 12))}
                maxLength={12}
              />
              <button className={styles.saveButton} onClick={handleNameSave}>
                OK
              </button>
            </div>
          ) : (
            <h2 className={styles.profileName} onClick={handleNameClick}>
              {profileUser.name} {isOwnProfile && '✏️'}
            </h2>
          )}
        </div>

        <div className={styles.profileStats}>
          <span className={styles.statItem} onClick={handleFollowersClick}>
            Подписчики: {profileUser.followers.length}
          </span>
          <span className={styles.statItem} onClick={handleFollowingClick}>
            Подписки: {profileUser.following.length}
          </span>
        </div>

        <div className={styles.profileActions}>
          {isOwnProfile ? (
            <>
              <button className={styles.actionButton} onClick={handleLogout}>
                Выйти
              </button>
              <button className={styles.createPostButton} onClick={() => setShowPostForm(!showPostForm)}>
                +
              </button>
            </>
          ) : (
            <button className={styles.actionButton} onClick={handleToggleFollow}>
              {profileUser.followers.includes(currentUserId || '') ? 'Отписаться' : 'Подписаться'}
            </button>
          )}
        </div>
      </div>

      {isOwnProfile && showPostForm && (
        <div className={styles.postForm}>
          <textarea
            className={styles.postTextarea}
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            placeholder="Что нового?"
            maxLength={280}
          />
          <button className={styles.publishButton} onClick={handleCreatePost}>
            Опубликовать
          </button>
        </div>
      )}

      <div className={styles.profilePosts}>
        <h3>Посты</h3>
        {userPosts.length === 0 ? (
          <p>Нет постов</p>
        ) : (
          userPosts.map((post) => <PostCard key={post.id} post={post} author={profileUser} />)
        )}
      </div>
    </div>
  );
};
