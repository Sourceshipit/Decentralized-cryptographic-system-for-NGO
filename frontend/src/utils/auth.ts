// Authentication utilities
export const getAuthToken = (): string | null => {
  return localStorage.getItem("auth_token");
};

export const getUser = () => {
  const email = localStorage.getItem("user_email");
  const name = localStorage.getItem("user_name");
  
  if (!email || !name) {
    return null;
  }
  
  return { email, name };
};

export const isAuthenticated = (): boolean => {
  return !!getAuthToken();
};

export const logout = (): void => {
  localStorage.removeItem("auth_token");
  localStorage.removeItem("user_email");
  localStorage.removeItem("user_name");
};

export const getAuthHeaders = () => {
  const token = getAuthToken();
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};
