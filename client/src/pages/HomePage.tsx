import { useEffect, useState } from "react";
import { Navbar } from "../components/Navbar";
import axios from "../lib/axios";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface Product {
  product_name: string;
  id: number;
  product_picture: string;
}

const HomePage = () => {
  const [trendingProducts, setTendingProducts] = useState<Product[]>([]);
  const [electronicProducts, setElectronicProducts] = useState<Product[]>([]);

  const fetchTrendingProducts = async () => {
    try {
      const response = await axios.get("/store/products?c=trending");
      if (response.status === 200) {
        setTendingProducts(response.data.results);
      } else {
        toast.error("Some error occured");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchElectronicProducts = async () => {
    try {
      const response = await axios.get("/store/products?c=electronics");
      if (response.status === 200) {
        setElectronicProducts(response.data.results);
      } else {
        toast.error("Some error occured");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProducts = async () => {
    await fetchTrendingProducts();
    await fetchElectronicProducts();
  };

  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <>
      <Navbar />
      <div className="pt-16 flex flex-col gap-y-6 py-4">
        <div className="px-8">
          <div className="text-4xl font-semibold text-gray-800">
            Trending Products
          </div>
          <div className="grid grid-cols-5 gap-x-3 mt-6">
            {trendingProducts.length > 0 &&
              trendingProducts.map((p) => {
                return (
                  <div
                    key={p.id}
                    onClick={() => navigate(`/product/details/${p.id}`)}
                    className="flex flex-col gap-y-3 items-center"
                  >
                    <div className="p-2 border-2 rounded border-gray-200">
                      <img
                        src={p.product_picture}
                        className="h-80 w-80 object-contain cursor-pointer hover:scale-105 transition-all"
                      ></img>
                    </div>
                    <div className="font-medium text-gray-800">
                      {p.product_name}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
        <div className="px-8">
          <div className="text-4xl font-semibold text-gray-800">
            Top in Electronics
          </div>
          <div className="grid grid-cols-5 gap-x-3 mt-6">
            {electronicProducts.length > 0 &&
              electronicProducts.map((p) => {
                return (
                  <div
                    key={p.id}
                    onClick={() => navigate(`/product/details/${p.id}`)}
                    className="flex flex-col gap-y-3 items-center"
                  >
                    <div className="p-2 border-2 rounded border-gray-200">
                      <img
                        src={p.product_picture}
                        className="h-80 w-80 object-contain cursor-pointer hover:scale-105 transition-all"
                      ></img>
                    </div>
                    <div className="font-medium text-gray-800">
                      {p.product_name}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
