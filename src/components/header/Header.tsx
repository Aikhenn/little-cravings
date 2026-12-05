import { Link, useLocation } from "react-router-dom"
import { formatPrice } from "@/bakes"
import { useOrder } from "@/order-context"
import shoppingBag from "@/assets/icons/shopping-bag.svg"
import HeaderNav from "./HeaderNav"
import { Button, buttonVariants } from "../ui/button"
import { useState } from "react"
import CartModal from "../modal/cart-modal"

const hideCartPaths = ["/orders/date", "/orders/details", "/orders/payment", "/orders/review"]


export default function Header() {
  const {pathname } = useLocation();
  const showCart = !hideCartPaths.includes(pathname);

  
  const { count, total, notice } = useOrder()
  const [isCartOpen, setIsCartOpen] = useState(false)
  
  const orderLabel = count > 0
    ? `Your order (${count}) · ${formatPrice(total)}`
    : `Your order (${count})`

  const handleCartClick = () => {
    setIsCartOpen(true)
  }



  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex min-h-22.5 w-full max-w-360 flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-4 sm:px-8 md:flex-nowrap md:px-10 xl:px-20">
        <div className="order-1 flex w-full items-center justify-between gap-3 md:contents">
          <Link
            to="/"
            className="order-1 font-heading text-[26px] leading-none text-[#3d2b23] sm:text-[32px]"
          >
            little cravings
          </Link>

          <Link
            to="/orders"
            className={buttonVariants({
              variant: "default",
              className: "order-1 shrink-0 text-[13px] leading-[1.55] text-white md:hidden",
            })}
          >
            Shop Now
          </Link>
        </div>

        <HeaderNav />

        <div className="order-2 hidden items-center gap-2 md:order-3 md:flex">
          <Link
            to="/orders"
            className={buttonVariants({
              variant: "default",
              className: "text-[13px] leading-[1.55] text-white",
            })}
          >
            Shop Now
          </Link>

      
        </div>
      </div>

      {showCart && (
      <Button
        onClick={handleCartClick}
        className="fixed right-5 bottom-5 z-50 inline-flex min-h-14 max-w-[calc(100vw-2.5rem)] items-center gap-2 rounded-full bg-primary px-5 text-[13px] font-semibold leading-[1.55] text-primary-foreground shadow-lg focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none"
      >
        <img src={shoppingBag} alt="" width={20} height={20} className="brightness-0 invert" />
          <span className="truncate">{orderLabel}</span>
        </Button>
      )}

      <p role="status" className="sr-only">
        {notice}
      </p>

      <CartModal open={isCartOpen} setOpen={setIsCartOpen} />

    </header>
  )
}
