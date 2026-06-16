"use client";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/schemas/auth-schema";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";
import { loginUser } from "@/services/auth-service";
import { Spinner } from "@/components/ui/spinner";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const router = useRouter();
  const {
    setUser,
    setEmail,
    setLoading,
    loading,
    setRole,
    setIsAuthenticated,
  } = useAuthStore();

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof loginSchema>) => {
    setLoading(true);
    try {
      const res = await loginUser(data.email, data.password);
      console.log("Login successful:", res);
      if (res.status === true) {
        setEmail(res.email);
        setUser(res.name);
        setRole(res.labels[0] ?? "employee");
        setIsAuthenticated(true);

        router.replace("/admin/dashboard");
        toast.success("Login successful");
      }
    } catch (error: any) {
      toast.error(error?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-col space-y-2 pb-2">
        <h1 className="text-2xl tracking-tight font-semibold">Login</h1>
        <p className="text-sm text-muted-foreground">
          Fill all the information correctly
        </p>
      </div>

      <Separator className="mb-4" />

      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
          {/* EMAIL */}
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Email</FieldLabel>
                <Input
                  {...field}
                  placeholder="Enter email"
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* PASSWORD */}
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Password</FieldLabel>
                <Input
                  {...field}
                  type="password"
                  placeholder="Enter password"
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <Field className="mt-4">
          <Button className="bg-indigo-500 h-10" type="submit">
            {loading ? <Spinner /> : "Login"}
          </Button>
        </Field>
      </form>
    </>
  );
};

export default LoginForm;
