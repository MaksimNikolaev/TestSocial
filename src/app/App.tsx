import { Navigate, Route, Routes } from 'react-router-dom';
import { useAppSelector } from './hooks';
import { AuthPage } from '../features/auth/AuthPage';
import { FeedPage } from '../features/feed/FeedPage';
import { ProfilePage } from '../features/profile/ProfilePage';
import { FollowersListPage } from '../features/followers/FollowersListPage';

export const App: React.FC = () => {
  const userId = useAppSelector((state) => state.auth.currentUserId);

  return (
    <Routes>
      <Route path="/auth" element={userId ? <Navigate to="/feed" /> : <AuthPage />} />
      <Route path="/feed" element={userId ? <FeedPage /> : <Navigate to="/auth" />} />
      <Route path="/profile/:id" element={userId ? <ProfilePage /> : <Navigate to="/auth" />} />
      <Route
        path="/profile/:id/followers"
        element={userId ? <FollowersListPage /> : <Navigate to="/auth" />}
      />
      <Route
        path="/profile/:id/following"
        element={userId ? <FollowersListPage /> : <Navigate to="/auth" />}
      />
      <Route path="*" element={<Navigate to={userId ? '/feed' : '/auth'} />} />
    </Routes>
  );
};
