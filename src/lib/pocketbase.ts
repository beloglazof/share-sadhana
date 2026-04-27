import Pocketbase from "pocketbase";

const client = new Pocketbase("http://127.0.0.1:8090"); // Replace later

export default client;

export const login = async (email: string, password: string) => {
  return await client.collection("users").authWithPassword(email, password);
};

export interface RegisterParams {
  email: string;
  password: string;
  passwordConfirm: string;
  name: string;
}

export const register = async (params: RegisterParams) => {
  return await client.collection("users").create(params);
};

export const logout = () => {
  client.authStore.clear();
};

export const getCurrentUser = () => {
  return client.authStore.model;
};
