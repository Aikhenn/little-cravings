import { Panel } from "@/components/panel";
import { Container } from "@/components/container";
import { OrderProgress } from "@/components/order-progress";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useOrder } from "@/order-context";
import { formatPrice, orderTotal } from "@/bakes";

function ReviewPage() {
  const { lines }= useOrder();

  const navigate = useNavigate();

  const total = orderTotal(lines.reduce((acc, line) => {
    acc[line.bake.id] = (acc[line.bake.id] || 0) + line.quantity;
    return acc;
  }, {} as Record<string, number>));

  return (
    <Container>
      <OrderProgress current={3} />
      <Panel>
      <h1>Review Order</h1>

      <div className="flex flex-col gap-3">
        {lines.map((line) => (
          <div key={line.bake.id} className="flex justify-between items-center p-3 border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <img src={line.bake.image} alt={line.bake.name} className="w-25 h-25 rounded-xl" />
              <div className="flex flex-col gap-2">
                <p>{line.bake.name}</p>
                <p>{line.bake.category}</p>
                <p>{line.quantity}</p>
              </div>
            </div>
            <p>{formatPrice(line.bake.price)}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center p-3 border-b border-border pb-3">
        <p>Total</p>
        <p>{formatPrice(total)}</p>
      </div>

      <Button onClick={() => navigate("/orders/payment")}>Proceed to Payment</Button>
      </Panel>
    </Container>
  )
}

export default ReviewPage;