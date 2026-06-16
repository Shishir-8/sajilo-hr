import { Client, Account, Databases } from "appwrite";

const client = new Client();

client
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject("6a2fc7c700371cd5ae29");

export const account = new Account(client);
export const databases = new Databases(client);

export const DATABASE_ID = "6a2ffb1e002e10869424";
export const EMPLOYEES_COLLECTION_ID = "employees";