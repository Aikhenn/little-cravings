import { BrowserRouter } from "react-router-dom"
import { OrderProvider } from "@/order-context"

import Navigation from "./navigation/Navigation"

export default function App() {
  return (
    <BrowserRouter>
      <OrderProvider>
        <Navigation />
      </OrderProvider>
    </BrowserRouter>
  )
}
