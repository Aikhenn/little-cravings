import { ArrowLeftIcon } from "lucide-react";
import { Button } from "../ui/button";
import { useOrder } from "@/order-context";
import { formatPrice } from "@/bakes";
function CheckoutButton() {
  const { total } = useOrder()
  return (
    
      <div className="fixed bottom-5 left-1/2 
      -translate-x-1/2 z-50 flex min-h-14
      max-w-[calc(100vw-2.5rem)] items-center justify-between
       gap-2 rounded-xl bg-primary px-2 pl-5 text-[13px]
        font-semibold leading-[1.55] text-white 
        shadow-lg focus-visible:ring-4 focus-visible:ring-ring
         focus-visible:outline-none w-1/2 f">
       
       <p className="flex-1">Total: {formatPrice(total)}</p>
       <Button  className="gap-2">
        <ArrowLeftIcon className="w-4 h-4" />
        Back
        </Button>
       <Button  variant="secondary" className="gap-2">

        Next
        </Button>

    </div>
  )
}

export default CheckoutButton;