import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { register as registerApi } from "@/services/authApi";

const registerSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Invalid email format"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
    confirmPassword: z.string().min(1, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

const Register = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await registerApi(data);
      if (response.success) {
        toast.success("Registration successful!");
        reset();
        navigate("/login");
      } else {
        toast.error(response.error?.message || "Registration failed!");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-semibold mb-2 text-gray-900 text-center">
          Get Started Now
        </h2>
        <p className="text-gray-500 mb-8 text-center">
          Enter your credentials to create your account
        </p>

        <form
          className="space-y-5"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          {[
            {
              label: "Name",
              type: "text",
              field: "name",
              placeholder: "Enter name",
            },
            {
              label: "E-mail Address",
              type: "email",
              field: "email",
              placeholder: "youremail@company.com",
            },
            {
              label: "Password",
              type: "password",
              field: "password",
              placeholder: "minimum 8 characters",
            },
            {
              label: "Re-enter Password",
              type: "password",
              field: "confirmPassword",
              placeholder: "confirm password",
            },
          ].map(({ label, type, field, placeholder }) => (
            <div key={field}>
              <label className="text-sm font-medium text-gray-700">
                {label}
              </label>
              <Input
                type={type}
                placeholder={placeholder}
                {...register(field)}
              />
              {errors[field] && (
                <p className="text-sm text-red-500 mt-1">
                  {errors[field].message}
                </p>
              )}
            </div>
          ))}

          <Button className="w-full py-5" disabled={isSubmitting} type="submit">
            {isSubmitting ? "Signing Up..." : "Sign Up"}
          </Button>
        </form>

        <p className="text-sm mt-6 text-center text-gray-600">
          Have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-600 font-medium cursor-pointer hover:underline"
          >
            Log in
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
