import React from 'react';
import type { Post } from '../../entities/Post';
import type { User } from '../../entities/User';
import styles from './PostCard.module.css';

interface PostCardProps {
  post: Post;
  author: User | undefined;
}

export const PostCard: React.FC<PostCardProps> = ({ post, author }) => {
  const date = new Date(post.createdAt).toLocaleDateString();
  const authorName = author ? author.name : 'Unknown';

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.author}>{authorName}</span>
        <span className={styles.date}>{date}</span>
      </div>
      <div className={styles.content}>{post.content}</div>
    </div>
  );
};
