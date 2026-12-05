import { Container } from "@/components/container";
import { OrderProgress } from "@/components/order-progress";
import { Panel } from "@/components/panel";
import { Input } from "@/components/ui/input";

function PaymentPage() {
  return (
    <Container>
      <OrderProgress current={4} />
      <Panel>
        <h1>Payment</h1>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <p>Card Number</p>
            <Input type="text" placeholder="Card Number" />
          </div>
        </div>
      </Panel>
    </Container>
  )
}

export default PaymentPage;