import { Navbar } from "../components/Navbar";
import { PageTitle } from "../components/PageTitle";
import { Card } from "../components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { loginSchema } from "../lib/schema";
import { z } from "zod";
import { Input } from "../components/Input";
import { useState } from "react";
import axios from "../lib/axios";
import { useUserStore } from "../store/userStore";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const navigate = useNavigate()

  const setUser = useUserStore((state) => state.setUser);

  const [loading, setLoading] = useState(false);

  const submitLoginForm = async (values: z.infer<typeof loginSchema>) => {
    try {
      setLoading(true);
      const response = await axios.post("/users/login/", {
        ...values,
      });
      if (response.status === 200) {
        localStorage.setItem("access", response.data.access);
        localStorage.setItem("refresh", response.data.refresh);
        setUser(response.data.user);
        navigate("/")
      } else {
        console.error(response.data.detail);
      }
    } catch (error) {
      console.error("Some error occured");
    } finally {
      form.reset();
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="pt-10">
        <PageTitle title="Log in to your account" />
        <div className="pt-10 flex justify-center">
          <Card className="w-xl">
            <form
              onSubmit={form.handleSubmit(submitLoginForm)}
              className="flex flex-col gap-y-6 px-6"
            >
              <Input
                label="Email"
                placeholder="Enter your email"
                type="email"
                id="login_form_email"
                {...form.register("email")}
              />
              <Input
                label="Password"
                placeholder="Enter your password"
                type="password"
                {...form.register("password")}
                id="login_form_password"
              />
              <button
                disabled={loading}
                className="w-full py-3 rounded-md cursor-pointer bg-green-500 text-white font-semibold text-center"
              >
                Login
              </button>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
