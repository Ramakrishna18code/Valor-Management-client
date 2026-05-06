import { useSelector } from 'react-redux';

export const useAuth = () => {
  const auth = useSelector((state) => state.auth);
  
  const isAuthenticated = !!auth.token;
  const isAdmin = auth.user?.role === 'ADMIN';
  const isTechnician = auth.user?.role === 'TECHNICIAN';
  const isClient = auth.user?.role === 'CLIENT';
  
  return {
    ...auth,
    isAuthenticated,
    isAdmin,
    isTechnician,
    isClient,
  };
};
