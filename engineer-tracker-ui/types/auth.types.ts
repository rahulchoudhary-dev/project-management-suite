export interface LoginFormValues {
  email: string;
  password: string;
}

export interface UserRole {
  slug: string;
}

export interface AuthUser {
  user?: {
    role?: UserRole;
  };
}
