import { client } from "./client";

const USERS_COLLECTION = "dev_sadhanaUsers";

export const login = async (email: string, password: string) => {
  return await client.collection(USERS_COLLECTION).authWithPassword(email, password);
};

export interface RegisterParams {
  email: string;
  password: string;
  passwordConfirm: string;
  name: string;
}

export const register = async (params: RegisterParams) => {
  return await client.collection(USERS_COLLECTION).create(params);
};

export const logout = () => {
  client.authStore.clear();
};

export const getCurrentUser = () => {
  return client.authStore.record;
};
