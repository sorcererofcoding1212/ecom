import { toast } from "sonner";
import { Navbar } from "../components/Navbar";
import { OrderCard } from "../components/OrderCard";
import { PageTitle } from "../components/PageTitle";
import { useEffect, useState } from "react";
import { ComponentLoader } from "../components/ComponentLoader";
import axios from "../lib/axios";

const OrdersPage = () => {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const fetchOrders = async () => {
    try {
      const response = await axios.get("/orders/api");
      if (response.status === 200) {
        setOrders(response.data.results);
      }
    } catch (error) {
      toast.error("Some error occured");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchOrders();
  }, []);
  return (
    <>
      <Navbar />
      {loading ? (
        <ComponentLoader />
      ) : (
        <div className="pt-10">
          <PageTitle title="My Orders" />
          <div className="mt-10 flex flex-col gap-y-4 items-center">
            {orders.length > 0 &&
              orders.map((o: any) => {
                return (
                  <OrderCard
                    key={o.id}
                    item_price={o.items[0].item_price}
                    product={o.items[0].product}
                    id={o.id}
                    quantity={o.items[0].quantity}
                    status={o.status_display}
                  />
                );
              })}
          </div>
        </div>
      )}
    </>
  );
};

export default OrdersPage;
