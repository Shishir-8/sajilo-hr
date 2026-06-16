"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import toast from "react-hot-toast";

import { employeeSchema } from "@/schemas/employee-schema";

import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createEmployee } from "@/services/employee-service";
import { useRouter } from "next/navigation";

const departments = [
  { label: "HR", value: "HR" },
  { label: "IT", value: "IT" },
  { label: "Finance", value: "FINANCE" },
  { label: "Marketing", value: "MARKETING" },
  { label: "Sales", value: "SALES" },
] as const;

const AddEmployeeForm = () => {
    const router = useRouter()
  const form = useForm<z.infer<typeof employeeSchema>>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      name: "",
      email: "",
      department: "",
      position: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof employeeSchema>) => {
    try {
      const res = await createEmployee(data);

      toast.success("Employee created successfully");
      form.reset();
      router.push("/admin/employees");
    } catch (error) {
      console.log(error);
      toast.error("Failed to create employee");
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 p-6">
      <FieldGroup>
        {/* NAME */}
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Name</FieldLabel>
              <Input placeholder="John Doe" {...field} />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        {/* EMAIL */}
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Email</FieldLabel>
              <Input placeholder="john@gmail.com" {...field} />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        {/* DEPARTMENT */}
        <Controller
          name="department"
          control={form.control}
          render={({ field }) => (
            <Field>
              <FieldContent>
                <FieldLabel>Department</FieldLabel>
              </FieldContent>

              <Select
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>

                <SelectContent>
                  {departments.map((d) => (
                    <SelectItem key={d.value} value={d.value}>
                      {d.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          )}
        />

        {/* POSITION */}
        <Controller
          name="position"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Position</FieldLabel>
              <Input placeholder="Frontend Developer" {...field} />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
      </FieldGroup>

      <Button type="submit" className=" bg-indigo-600">
        Create Employee
      </Button>
    </form>
  );
};

export default AddEmployeeForm;