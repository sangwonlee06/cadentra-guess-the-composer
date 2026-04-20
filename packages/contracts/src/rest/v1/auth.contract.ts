export interface RegisterUserRequest {
  email: string;
  password: string;
  displayName: string;
}

export interface LoginUserRequest {
  email: string;
  password: string;
}

export interface AuthTokenPair {
  accessToken: string;
  refreshToken: string;
}
