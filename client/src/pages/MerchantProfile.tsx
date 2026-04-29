import { useEffect } from "react";
import { useUserStore } from "../store/userStore";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { PageTitle } from "../components/PageTitle";

const MerchantProfile = () => {
  const user = useUserStore((state) => state.user);
  const navigate = useNavigate();
  useEffect(() => {
    if (user && !user.is_merchant) {
      navigate("/");
    }
  }, []);
  return (
    <>
      <Navbar />
      <div className="pt-20">
        <PageTitle title="Merchant Profile" />
        <div className="flex justify-center mt-10">
          <button
            onClick={() => {
              navigate("/merchant/publish/product");
            }}
            className="py-3 cursor-pointer px-8 rounded-md text-white font-semibold bg-rose-500"
          >
            Publish a Product
          </button>
        </div>
      </div>
    </>
  );
};

export default MerchantProfile;
