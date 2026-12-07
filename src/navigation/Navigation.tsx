import Layout from "@/pages/Layout";
import Main from "@/pages/Main";
import { DatePage } from "@/pages/Checkout/date-page";
import DetailsPage from "@/pages/Checkout/details-page";
import { Menu } from "@/pages/Menu/menu";
import { Navigate, Route, Routes } from "react-router-dom";
import ReviewPage from "@/pages/Checkout/review-page";
import PaymentPage from "@/pages/Checkout/payment-page";
import CheckoutLayout from "@/pages/checkout-layout";

function Navigation() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Main />} />
        <Route path="orders" element={<Menu />} />
      </Route>

      <Route path="orders" element={<CheckoutLayout />}>
        <Route path="details" element={<DetailsPage />} />
        <Route path="date" element={<DatePage />} />
        <Route path="review" element={<ReviewPage />} />
        <Route path="payment" element={<PaymentPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default Navigation;