// Utilitários para autenticação
export const getCurrentUser = () => {
  try {
    const userData = localStorage.getItem('fintechUser');
    if (userData) {
      return JSON.parse(userData);
    }
    return null;
  } catch (error) {
    console.error('Erro ao buscar usuário atual:', error);
    return null;
  }
};

export const getCurrentUserId = () => {
  const user = getCurrentUser();
  return user?.id || 1; // fallback para ID 1 se não encontrar
};

export const isUserLoggedIn = () => {
  const token = localStorage.getItem('fintechToken');
  const user = getCurrentUser();
  return !!(token && user);
};