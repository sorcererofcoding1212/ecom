import { ChevronsUpDown } from "lucide-react";
import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";

interface OrderCardProps {
  id: number;
  item_price: number;
  product: {
    id: number;
    product_name: string;
    price: number;
  };
  quantity: number;
  status: string;
}

export const OrderCard = ({
  id,
  item_price,
  product,
  quantity,
  status
}: OrderCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="flex w-96 rounded-md flex-col gap-2 bg-gray-100 border-gray-200 border py-4 px-8"
    >
      <div className="flex items-center justify-between gap-4 px-4">
        <h4 className="text-sm font-semibold">Order #{id}</h4>
        <CollapsibleTrigger asChild>
          <button className="size-8 cursor-pointer">
            <ChevronsUpDown />
            <span className="sr-only">Toggle details</span>
          </button>
        </CollapsibleTrigger>
      </div>
      <div className="flex items-center justify-between rounded-md border px-4 py-2 text-sm">
        <span className="text-muted-foreground">Status</span>
        <span className="font-medium">{status}</span>
      </div>
      <CollapsibleContent className="flex flex-col gap-2">
        <div className="rounded-md border px-4 py-2 text-sm">
          <p className="font-medium">Items</p>
          <p className="text-muted-foreground">
            {quantity}x {product.product_name}
          </p>
        </div>
        <div className="rounded-md border px-4 py-2 text-sm">
          <p className="font-medium">Bill</p>
          <p className="text-muted-foreground">{quantity * item_price}</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};
