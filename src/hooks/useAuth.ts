import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { login, register, logout } from '@/store/slices/authSlice';
import { LoginCredentials, RegisterData } from '@/types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading, error } = useAppSelector((state) => state.auth);

  const handleLogin = useCallback(
    async (credentials: LoginCredentials) => {
      const result = await dispatch(login(credentials));
      return result;
    },
    [dispatch]
  );

  const handleRegister = useCallback(
    async (data: RegisterData) => {
      const result = await dispatch(register(data));
      return result;
    },
    [dispatch]
  );

  const handleLogout = useCallback(async () => {
    await dispatch(logout());
  }, [dispatch]);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
  };
};

