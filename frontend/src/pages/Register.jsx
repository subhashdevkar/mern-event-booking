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
    email: z.string().min(1, "Email is required").email("Invalid email format"),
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
    <div className="flex justify-center min-h-screen">
      <div className="w-full max-w-md ">
        <h2 className="text-3xl font-semibold mb-2 text-[#161616]">
          Get Started Now
        </h2>
        <p className="text-gray-500 mb-8">
          Enter your credentials to make your account
        </p>

        <form
          className="space-y-5"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div>
            <label className="text-lg font-medium text-[#161616]">Name</label>
            <Input type="text" placeholder="Enter name" {...register("name")} />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="text-lg font-medium text-[#161616]">
              E-mail Address
            </label>
            <Input
              type="email"
              placeholder="youremail@company.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="text-lg font-medium text-[#161616]">
              Password
            </label>
            <Input
              type="password"
              placeholder="minimum 8 characters"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="text-lg font-medium text-[#161616]">
              Re-enter Password
            </label>
            <Input
              type="password"
              placeholder="minimum 8 characters"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <Button className="py-5" disabled={isSubmitting} type="submit">
            {isSubmitting ? "Signing Up..." : "Sign Up"}
          </Button>
        </form>

        <p className="text-sm mt-6 font-medium text-[#161616]">
          Have an account?{" "}
          <a
            onClick={() => navigate("/login")}
            className="cursor-pointer hover:underline"
          >
            Log in
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
