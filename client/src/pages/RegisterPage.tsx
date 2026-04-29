import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { PageTitle } from "../components/PageTitle";
import { Card } from "../components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../lib/schema";
import { z } from "zod";
import { toast } from "sonner";
import { Input } from "../components/Input";
import { useUserStore } from "../store/userStore";
import axios from "../lib/axios";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const form = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      username: "",
      first_name: "",
      last_name: "",
      password: "",
    },
  });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const setUser = useUserStore((state) => state.setUser);
  const submitRegisterForm = async (values: z.infer<typeof registerSchema>) => {
    try {
      setLoading(true);
      const response = await axios.post("/users/api/", {
        ...values,
      });
      if (response.status === 201) {
        localStorage.setItem("access", response.data.access);
        localStorage.setItem("refresh", response.data.refresh);
        setUser(response.data.user);
        navigate("/");
      } else {
        toast.error(response.data.detail);
      }
    } catch (error) {
      toast.error("Some error occured");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <Navbar />
      <div className="pt-10">
        <PageTitle title="Create account" />
        <div className="pt-10 flex justify-center">
          <Card className="w-xl">
            <form
              onSubmit={form.handleSubmit(submitRegisterForm)}
              className="flex flex-col gap-y-6 px-6"
            >
              <Input
                label="Email"
                placeholder="Enter your email"
                type="email"
                id="register_form_email"
                {...form.register("email")}
              />
              <Input
                label="Username"
                placeholder="Enter your username"
                type="text"
                id="register_form_username"
                {...form.register("username")}
              />
              <div className="flex justify-between gap-x-6">
                <Input
                  label="First Name"
                  placeholder="Enter your first name"
                  type="text"
                  id="register_form_first_name"
                  {...form.register("first_name")}
                />
                <Input
                  label="Last Name"
                  placeholder="Enter your last name"
                  type="text"
                  id="register_form_last_name"
                  {...form.register("last_name")}
                />
              </div>
              <Input
                label="Password"
                placeholder="Enter your password"
                type="password"
                {...form.register("password")}
                id="register_form_password"
              />
              <button
                disabled={loading}
                className="w-full py-3 rounded-md cursor-pointer bg-green-500 text-white font-semibold text-center"
              >
                Register
              </button>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;
