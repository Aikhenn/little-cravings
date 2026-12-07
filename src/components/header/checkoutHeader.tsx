import { Link, useNavigate } from "react-router-dom";
import { Button, buttonVariants } from "../ui/button";
import HeaderNav from "./HeaderNav";
import { useOrder } from "@/order-context";
import { OrderProgress } from "../order-progress";
import { ArrowLeftIcon } from "lucide-react";

function CheckoutHeader() {
  const { count, total, notice } = useOrder()
  const navigate = useNavigate()
  return (
    <header className="border-b border-border bg-background">
    <div className="mx-auto flex min-h-22.5 w-full max-w-360 flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-4 sm:px-8 md:flex-nowrap md:px-10 xl:px-20">
      <div className="order-1 flex w-full items-center justify-between gap-3 md:contents">

        <Button variant="ghost" className="gap-2" onClick={() => navigate("/orders")}>
          <ArrowLeftIcon className="w-4 h-4" />
          Back to Menu
        </Button>
      </div>

      <div className="order-3 flex items-center gap-2">
        <OrderProgress />
      </div>


      <div className="order-2 hidden items-center gap-2 md:order-3 md:flex">
      <Link
          to="/"
          className="order-1 font-heading text-[26px] leading-none text-[#3d2b23] sm:text-[32px]"
        >
          little cravings
        </Link>
    
      </div>
    </div>

    

    <p role="status" className="sr-only">
      {notice}
    </p>


  </header>
  )
}

export default CheckoutHeader;