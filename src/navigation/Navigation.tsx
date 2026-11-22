import Layout from "@/pages/Layout";
import Main from "@/pages/Main";
import { CartPage } from "@/pages/Orders/cart-page";
import { CheckoutPage } from "@/pages/Orders/checkout-page";
import { DatePage } from "@/pages/Orders/date-page";
import { MenuPage } from "@/pages/Orders/menu-page";
import { Navigate, Route, Routes } from "react-router-dom";

function Navigation() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
      <Route index element={<Main />} />

      <Route path="orders" >
        <Route index element={<MenuPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="date" element={<DatePage />} />
        <Route path="checkout" element={<CheckoutPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>

  )
}

export default Navigation;