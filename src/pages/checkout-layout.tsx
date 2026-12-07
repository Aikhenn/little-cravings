import CheckoutBar from "@/components/checkoutBar/checkout-bar";
import CheckoutHeader from "@/components/header/checkoutHeader";
import { Outlet } from "react-router-dom";

function CheckoutLayout() {
  return (    
    <main className='flex flex-col h-dvh'>
      <div className='shrink-0'>
        <CheckoutHeader />
      </div>

      <div className='min-h-0 flex-1 overflow-y-auto pb-24 md:pb-0'>
        <Outlet />
      </div>

      <div className='shrink-0'> 
        <CheckoutBar />
      </div>
    </main>
  )
}

export default CheckoutLayout;