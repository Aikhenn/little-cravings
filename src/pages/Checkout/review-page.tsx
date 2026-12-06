import { Panel } from "@/components/panel";
import { Container } from "@/components/container";
import { OrderProgress } from "@/components/order-progress";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useOrder } from "@/order-context";
import { formatPrice } from "@/bakes";
import { Separator } from "@/components/ui/separator";
import { formatOrderDate, orderHourLabel } from "@/schedule";

function ReviewPage() {
  const { order, total } = useOrder();
  const { details, bakes } = order;
  const navigate = useNavigate();

  return (
    <Container>
      <OrderProgress current={3} />
      <h1>Review Order</h1>

      <Panel>
        <div className="flex flex-col gap-6 md:flex-row md:gap-12">
          <div className="flex w-1/2 flex-col gap-3">
            <h1 className="text-xl font-bold">Details</h1>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between">
                <p>Full Name</p>
                <p>{details.name || "—"}</p>
              </div>

              <div className="flex justify-between">
                <p>Email</p>
                <p>{details.email || "—"}</p>
              </div>
              <div className="flex justify-between">
                <p>Phone Number</p>
                <p>{details.number ? `+63 ${details.number}` : "—"}</p>
              </div>
              <div className="flex justify-between">
                <p>Address</p>
                <p>{details.address || "—"}</p>
              </div>
              <div className="flex justify-between">
                <p>Date and Time</p>
                <p>
                  {formatOrderDate(details.date)} · {orderHourLabel(details.time)}
                </p>
              </div>

              <div className="flex justify-between">
                <p>Pickup/Delivery</p>
                <p>{details.type === "pickup" ? "Pickup" : "Delivery"}</p>
              </div>
              <div className="flex justify-between">
                <p>Payment Method</p>
                <p>{details.payment || "Not chosen yet"}</p>
              </div>
            </div>
          </div>
          <Separator orientation="vertical" />
          <div className="flex w-1/2 flex-col gap-3">
            <h1 className="text-xl font-bold">Your Bakes</h1>
            {bakes.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b border-dashed border-border p-3 pb-3"
              >
                <div className="flex items-center gap-2">
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium">
                      {item.quantity} x - {item.bake.name}
                    </p>
                    {item.bake.inclusions.map((piece) => (
                      <p
                        key={piece.name}
                        className="text-xs text-muted-foreground"
                      >
                        {piece.quantity}pcs {piece.name}
                      </p>
                    ))}
                  </div>
                </div>
                <p>{formatPrice(item.bake.price * item.quantity)}</p>
              </div>
            ))}
                    <div className="flex items-center justify-between p-3 pb-3">
          <p className="text-xl font-bold">Total</p>
          <p className="text-xl font-bold">{formatPrice(total)}</p>
        </div>
          </div>
        </div>

        <Separator className="my-3" />


        <Button onClick={() => navigate("/orders/payment")}>
          Proceed to Payment
        </Button>
      </Panel>
    </Container>
  );
}

export default ReviewPage;
