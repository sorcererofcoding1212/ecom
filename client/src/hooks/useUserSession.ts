import { useEffect, useState } from "react";
import { useUserStore } from "../store/userStore";
import axios from "../lib/axios";
import { toast } from "sonner";

export const useUserSession = () => {
  const user = useUserStore((state) => state.user);
  const setUser = useUserStore((state) => state.setUser);
  const [loading, setLoading] = useState(true);

  const getUserSession = async () => {
    try {
      const response = await axios.get("/users/me/");
      setUser(response.data);
    } catch (error) {
      toast.error("Some error occured");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const access = localStorage.getItem("access");
    if (access) getUserSession();
  }, []);

  return {user, loading}
};
