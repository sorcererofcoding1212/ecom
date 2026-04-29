import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../lib/axios";
import { toast } from "sonner";
import { Navbar } from "../components/Navbar";
import { ComponentLoader } from "../components/ComponentLoader";
import { CiCirclePlus, CiCircleMinus } from "react-icons/ci";

interface Product {
  id: number;
  product_name: string;
  product_desc: string;
  product_picture: string;
  seller: {
    id: number;
    first_name: string;
    last_name: string;
  };
  category: {
    id: number;
    category_name: string;
  };
}

const ProductDetailPage = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/store/products/${productId}`);
      if (response.status === 200) setProduct(response.data);
      else toast.error(response.data.detail || "Some error occured");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const placeOrder = async (productId: string) => {
    try {
      const response = await axios.post("/orders/api/", {
        items: [
          {
            product_id: productId,
            quantity: quantity,
          },
        ],
      });
      if (response.status === 201) {
        toast.success("Order created");
        navigate("/");
      } else toast.error(response.data.detail || "Some error occured");
    } catch (error) {
      toast.error("Some error occured");
    }
  };

  const [showOrderButton, setShowOrderButton] = useState(false);

  useEffect(() => {
    fetchProductDetails();
  }, [productId]);
  return (
    <>
      <Navbar />
      {loading ? (
        <ComponentLoader />
      ) : product ? (
        <div className="flex pt-20 px-12">
          <div className="p-2 border-2 rounded border-gray-200">
            <img
              src={product.product_picture}
              className="h-96 w-96 object-contain"
            ></img>
          </div>
          <div className="flex flex-col items-center min-w-[40%] ml-[10%] relative">
            <div className="font-semibold text-5xl text-gray-800">
              {product.product_name}
            </div>
            <div className="mt-6 font-semibold text-lg text-gray-600">
              {product.product_desc}
            </div>
            <div className="absolute bottom-40">
              <button
                onClick={() => {
                  if (!productId) return;
                  setShowOrderButton(true);
                }}
                className="bg-yellow-500 border border-gray-200 text-white px-6 py-2 rounded cursor-pointer"
              >
                Add to cart
              </button>
            </div>
            {showOrderButton && (
              <>
                <div className="absolute bottom-20">
                  <div className="border-yellow-500 items-center border-[1.5px] gap-x-4 px-4 py-2 rounded cursor-pointer flex justify-between">
                    <div>
                      <CiCircleMinus
                        onClick={() => {
                          if (quantity === 1) return;
                          setQuantity((q) => q - 1);
                        }}
                        size={22}
                        className="text-yellow-500 cursor-pointer"
                      />
                    </div>
                    <div className="text-gray-800 selection:bg-transparent">
                      Select Quantity : {quantity}
                    </div>
                    <div>
                      <CiCirclePlus
                        onClick={() => {
                          setQuantity((q) => q + 1);
                        }}
                        size={22}
                        className="text-yellow-500 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-2">
                  <button
                    onClick={() => {
                      if (!productId) return;
                      placeOrder(productId);
                    }}
                    className="bg-green-500 cursor-pointer rounded px-6 py-2 text-white"
                  >
                    Order now
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="pt-20 text-center text-5xl font-semibold text-rose-500">
          Product does not exist
        </div>
      )}
    </>
  );
};

export default ProductDetailPage;
