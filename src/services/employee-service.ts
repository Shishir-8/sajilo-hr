import {
  DATABASE_ID,
  databases,
  EMPLOYEES_COLLECTION_ID,
} from "@/lib/appwrite";

import { ID, Query } from "appwrite";

export type EmployeePayload = {
  name: string;
  email: string;
  department: string;
  position: string;
};

export const getEmployees = async (
  page = 1,
  limit = 9,
  search = ""
) => {
  const queries = [
    Query.limit(limit),
    Query.offset((page - 1) * limit),
    Query.orderDesc("$createdAt"),
  ];

  if (search.trim()) {
    queries.push(Query.search("name", search));
  }

  return await databases.listDocuments(
    DATABASE_ID,
    EMPLOYEES_COLLECTION_ID,
    queries
  );
};

export const getEmployeeById = async (
  employeeId: string
) => {
  return await databases.getDocument(
    DATABASE_ID,
    EMPLOYEES_COLLECTION_ID,
    employeeId
  );
};

export const createEmployee = async (
  data: EmployeePayload
) => {
  return await databases.createDocument(
    DATABASE_ID,
    EMPLOYEES_COLLECTION_ID,
    ID.unique(),
    data
  );
};

export const updateEmployee = async (
  employeeId: string,
  data: Partial<EmployeePayload>
) => {
  return await databases.updateDocument(
    DATABASE_ID,
    EMPLOYEES_COLLECTION_ID,
    employeeId,
    data
  );
};

export const deleteEmployee = async (
  employeeId: string
) => {
  return await databases.deleteDocument(
    DATABASE_ID,
    EMPLOYEES_COLLECTION_ID,
    employeeId
  );
};