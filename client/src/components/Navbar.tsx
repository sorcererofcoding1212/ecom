import { LucideLogOut, SearchIcon, UserCircle2 } from "lucide-react";
import { useUserStore } from "../store/userStore";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "../lib/axios";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { useUserSession } from "../hooks/useUserSession";

interface SearchItem {
  product_name: string;
  id: number;
}

export const Navbar = () => {
  const { user } = useUserSession();
  const setUser = useUserStore((state) => state.setUser);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [loading, setLoading] = useState(false);
  const handleLogout = async () => {
    if (loading) return;
    try {
      setLoading(true);
      const refreshToken = localStorage.getItem("refresh");
      const response = await axios.post("/users/logout/", {
        refresh: refreshToken,
      });
      if (response.status === 205) {
        setUser(null);
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        navigate("/login");
      } else {
        toast.error(response.data.detail || "Some error occured");
      }
    } catch (error) {
      toast.error("Some error occured");
    } finally {
      setLoading(false);
    }
  };
  const [searchItems, setSearchItems] = useState<SearchItem[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const fetchSearchResults = async (key: string) => {
    setShowSearchResults(true);
    const response = await axios.get(`/store/products/?search=${key}`);
    setSearchItems(response.data.results);
  };
  useEffect(() => {
    if (searchInput.length < 1) {
      setShowSearchResults(false);
      return;
    }
    fetchSearchResults(searchInput);
  }, [searchInput]);
  return (
    <div className="bg-gray-800 flex px-8 justify-between py-4 items-center relative">
      <div
        onClick={() => navigate("/")}
        className="italic text-white text-lg font-semibold cursor-pointer"
      >
        MyEcom
      </div>
      <div className="absolute left-[50%] z-50 -translate-x-[50%]">
        <div className="flex relative">
          <input
            onChange={(e) => {
              setSearchInput(e.target.value);
            }}
            type="text"
            className="w-xl bg-zinc-200 px-4 py-2 relative rounded placeholder:text-sm outline-zinc-300"
            placeholder="Search for products"
            value={searchInput}
          />
          <div className="absolute w-12 right-0 h-full flex items-center bg-gray-300 justify-center rounded">
            <SearchIcon className="opacity-60 size-5 cursor-pointer" />
          </div>
          {searchItems.length > 0 && showSearchResults && (
            <div className="absolute mt-14 flex flex-col rounded bg-gray-100 w-full">
              {searchItems.map((s) => {
                return (
                  <div
                    onClick={() => {
                      setSearchInput("");
                      navigate(`/product/details/${s.id}`);
                      setShowSearchResults(false);
                    }}
                    key={s.id}
                    className="border-b border-gray-300 px-4 py-3 hover:bg-gray-200 cursor-pointer"
                  >
                    {s.product_name}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <div className="flex gap-x-8">
        {user ? (
          <div className="flex gap-x-8 items-center">
            <div className="text-white font-medium text-sm">
              Welcome {user.first_name}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <UserCircle2 className="text-zinc-200 cursor-pointer" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => {
                    navigate("/orders")
                  }}>My Orders</DropdownMenuItem>
                  {!user.is_merchant ? (
                    <DropdownMenuItem
                      onClick={async () => {
                        try {
                          const response = await axios.post(
                            "/users/merchant/create/",
                          );
                          if (response.status !== 200) {
                            toast.error(
                              response.data.detail || "Some error occured",
                            );
                          } else {
                            toast.success(response.data.detail);
                          }
                        } catch (error) {
                          toast.error("Some error occured");
                        }
                      }}
                    >
                      Become a Merchant
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem
                      onClick={() => {
                        navigate("/merchant/profile");
                      }}
                    >
                      Merchant Profile
                    </DropdownMenuItem>
                  )}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <LucideLogOut
              onClick={handleLogout}
              className="text-zinc-200 cursor-pointer"
            />
          </div>
        ) : pathname === "/register" ? (
          <button
            onClick={() => {
              navigate("/login");
            }}
            className="bg-zinc-100 cursor-pointer font-medium text-gray-600 px-4 py-2 rounded"
          >
            Login
          </button>
        ) : (
          <button
            onClick={() => {
              navigate("/register");
            }}
            className="bg-zinc-100 cursor-pointer text-gray-600 font-medium px-4 py-2 rounded"
          >
            Register
          </button>
        )}
      </div>
    </div>
  );
};
