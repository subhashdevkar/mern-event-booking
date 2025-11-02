import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { login } from "@/services/authApi";

const loginSchema = z.object({
  email: z.email("Invalid email format"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await login(data);

      if (response.success) {
        toast.success("Login successful!");
        reset();
        navigate("/");
      } else {
        toast.error(response.error?.message || "Login failed!");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong!");
    }
  };

  return (
    <div className="flex justify-center min-h-screen">
      <div className="w-full max-w-md">
        <h2 className="text-3xl font-semibold mb-2 text-[#161616]">
          Welcome Back
        </h2>
        <p className="text-gray-500 mb-8">
          Enter your credentials to log in to your account
        </p>

        <form
          className="space-y-5"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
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

          <Button className="py-5" disabled={isSubmitting} type="submit">
            {isSubmitting ? "Logging in..." : "Log In"}
          </Button>
        </form>

        <p className="text-sm mt-6 font-medium text-[#161616]">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
