import { account } from "../lib/appwrite";

export const loginUser = async (email: string, password: string) => {
  await account.createEmailPasswordSession(email, password);
  const user = await account.get();
  return user
};


export const logoutUser = async () => {
  return await account.deleteSession("current");
};
