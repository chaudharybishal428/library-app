export interface User {
  name: string;
  email: string;
}

export interface LoginResult {
  token: string;
  user: User;
  expiresAt: number; // timestamp in milliseconds
}