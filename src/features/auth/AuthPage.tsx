import React, { useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../app/hooks';
import { loginOrCreateUser } from './AuthSlice';
import styles from './AuthPage.module.css';

export const AuthPage: React.FC = () => {
  const [name, setName] = useState<string>('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value.slice(0, 12));
  };

  const handleSubmit = async () => {
    if (name.length > 3) {
      await dispatch(loginOrCreateUser(name.trim()));
      navigate('/feed');
    }
  };

  const isButtonActive = name.length > 3 && name.length <= 12;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Введите имя</h1>
      <input
        className={styles.input}
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="Ваше имя"
        maxLength={12}
      />
      <button className={styles.button} onClick={handleSubmit} disabled={!isButtonActive}>
        Продолжить
      </button>
    </div>
  );
};
