import { formatPrice } from "@/bakes";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { useOrder } from "@/order-context";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

interface CartModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

function CartModal({ open, setOpen, }: CartModalProps) {
  const { order, total, removeOne, increaseItem } = useOrder()
  const items = order.bakes
  const navigate = useNavigate();

  function handleCheckout() {
    setOpen(false)
    navigate("/orders/date")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen} >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Review your order</DialogTitle>
        </DialogHeader>
        {items.length === 0 ? (
          <p>Your order is empty. Add a bake to start.</p>
        ) : (
          <ul className="flex flex-col gap-4">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <img src={item.bake.image} alt={item.bake.imageAlt} width={64} height={64} />
                <div className="flex-1">
                  <p>{item.bake.name}</p>
                  <p>{formatPrice(item.bake.price)} each</p>
                  {item.bake.inclusions.length > 0 ? (
                    <ul className="mt-1 flex flex-col gap-0.5">
                      {item.bake.inclusions.map((piece) => (
                        <li key={piece.name} className="text-sm text-muted-foreground">
                          {piece.quantity}× {piece.name}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                
                <button type="button" onClick={() => removeOne(item.id)}>−</button>
                <p>{item.quantity}</p>
                <button type="button" onClick={() => increaseItem(item.id)}>+</button>
                <p>{formatPrice(item.bake.price * item.quantity)}</p>
              </li>
            ))}
          </ul>

        )}
        <div className="flex items-center sm:justify-between"> 
        <p>SubTotal: </p>
        <p>{formatPrice(total)}</p>
        </div>

        <DialogFooter className="sm:flex sm:flex-col items-center ">
          <Button className="w-full" onClick={handleCheckout}>Checkout</Button>

        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default CartModal
