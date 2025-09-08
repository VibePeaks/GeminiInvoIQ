import { useLocalAuth } from '../context/LocalAuthContext';

export const useAuth = () => {
  const { user, loading, signIn, signOut } = useLocalAuth();

  return {
    user,
    loading,
    signIn,
    signOut,
    // Note: signUp and resetPassword not implemented for local auth
    signUp: async () => { throw new Error('Sign up not implemented for local auth'); },
    resetPassword: async () => { throw new Error('Reset password not implemented for local auth'); },
  };
};
