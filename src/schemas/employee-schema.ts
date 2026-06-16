import { z } from "zod";

export const employeeSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  department: z.string().min(1, "Department required"),
  position: z.string().min(1, "Position required"),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;