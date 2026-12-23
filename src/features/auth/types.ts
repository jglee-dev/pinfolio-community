export type LoginPayload = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type LoginResponse = {
  user: {
    id: string;
    email: string | undefined;
    nickname: string | null;
  };
};
