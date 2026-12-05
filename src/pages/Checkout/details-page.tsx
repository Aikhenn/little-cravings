import { Panel } from "@/components/panel";
import { Container } from "@/components/container";
import { OrderProgress } from "@/components/order-progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";

function DetailsPage() {
  const navigate = useNavigate();
  return (
    <Container>
      <OrderProgress current={2} />
      <div className="flex flex-col gap-3">
        <h1 className="font-heading text-[32px] leading-[1.18] md:text-[44px]">Order Details</h1>
        <p className="text-sm leading-normal text-muted-foreground">Review your order details and place your order.</p>
      </div>

      <Panel className="md:gap-3">

        <p>Full Name</p>
        <Input
          type="text"
          placeholder="First Name"
        />
        <p>Email</p>
        <Input
          type="email"
          placeholder="Email"
        />
        <p>Phone</p>
        <Input
          type="tel"
          placeholder="Phone"
        />
        <div className="h-px bg-border" />

        <div className="flex justify-between p-3">
          <Button variant="ghost" onClick={() => navigate("/orders/date")}>Back</Button>
          <Button onClick={() => navigate("/orders/review")}>Review Order</Button>
        </div>

      </Panel>
    </Container>
  )
}

export default DetailsPage;