import { useForm } from "react-hook-form";
import { Navbar } from "../components/Navbar";
import { PageTitle } from "../components/PageTitle";
import { Card } from "../components/ui/card";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { publishProductSchema } from "../lib/schema";
import { Input } from "../components/Input";
import axios from "../lib/axios";
import { toast } from "sonner";

const MerchantPublishProduct = () => {
  const form = useForm({
    resolver: zodResolver(publishProductSchema),
    defaultValues: {
      product_name: "",
      product_desc: "",
      product_picture: "",
      price: NaN,
      category: "",
    },
  });

  const submitProductPublishForm = async (
    values: z.infer<typeof publishProductSchema>,
  ) => {
    try {
      const response = await axios.post("/store/products/", values);
      if(response.status === 201) {
        toast.success(response.data.detail)
        form.reset()
      }
    } catch (error) {
      toast.error("Some error occured")
    }
  };
  return (
    <>
      <Navbar />
      <div className="pt-10">
        <PageTitle title="Publish Product" />
        <div className="pt-10 flex justify-center">
          <Card className="w-xl">
            <form
              onSubmit={form.handleSubmit(submitProductPublishForm)}
              className="flex flex-col gap-y-6 px-6"
            >
              <Input
                label="Name"
                placeholder="Enter product name"
                type="text"
                id="publish_product_form_product_name"
                {...form.register("product_name")}
              />
              <Input
                label="Description"
                placeholder="Enter product description"
                type="text"
                {...form.register("product_desc")}
                id="publish_product_form_product_desc"
              />
              <div className="flex justify-between gap-x-2">
                <Input
                  label="Price"
                  placeholder="Enter product price"
                  type="number"
                  {...form.register("price", { valueAsNumber: true })}
                  id="publish_product_form_product_price"
                />
                <Input
                  label="Category"
                  placeholder="Enter product category"
                  type="text"
                  {...form.register("category")}
                  id="publish_product_form_product_category"
                />
              </div>
              <Input
                label="Image"
                placeholder="Enter product image (optional)"
                type="textx"
                {...form.register("product_picture")}
                id="publish_product_form_product_picture"
              />
              <button className="w-full py-3 rounded-md cursor-pointer bg-green-500 text-white font-semibold text-center">
                Publish Product
              </button>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
};

export default MerchantPublishProduct;
