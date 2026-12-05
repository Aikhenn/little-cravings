import { formatPrice, type Bake } from "@/bakes";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { useOrder } from "@/order-context";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
interface CartModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

function CartModal({ open, setOpen, }: CartModalProps) {
  const { lines, total, removeOne, addBake } = useOrder()
  const navigate = useNavigate();


  function handleCheckout() {
    setOpen(false)
    navigate("/orders/date")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen} >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Review your cart</DialogTitle>
        </DialogHeader>
        {lines.length === 0 ? (
          <p>Your order is empty. Add a bake to start.</p>
        ) : (
          <ul className="flex flex-col gap-4">
            {lines.map((line) => (
              <li key={line.bake.id} className="flex items-center gap-3">
                <img src={line.bake.image} alt={line.bake.imageAlt} width={64} height={64} />
                <div className="flex-1">
                  <p>{line.bake.name}</p>
                  <p>{formatPrice(line.bake.price)} each</p>
                </div>
                <button type="button" onClick={() => removeOne(line.bake)}>−</button>
                <p>{line.quantity}</p>
                <button type="button" onClick={() => addBake(line.bake)}>+</button>
                <p>{formatPrice(line.bake.price * line.quantity)}</p>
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