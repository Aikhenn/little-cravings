import { formatPrice, type Bake, type BoxChoice, type BoxPiece } from "@/bakes";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "../ui/dialog";
import { useState } from "react";

interface ProductModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  product: Bake | null;
  onAdd: (product: Bake) => void;
}

export function ProductModal({ open, setOpen, product, onAdd }: ProductModalProps) {
  const [picked, setPicked] = useState<BoxPiece[]>([]);
  const [pickError, setPickError] = useState("");

  const filled = picked.reduce((sum, piece) => sum + piece.quantity, 0)

  const addPiece = (choice: BoxChoice) => {
    setPicked((current) => {
      const currentFilled = current.reduce((sum, piece) => sum + piece.quantity, 0)
      if (currentFilled >= 4) return current

      const existing = current.find((piece) => piece.name === choice.name)
      if (!existing) {
        return [...current, { quantity: 1, name: choice.name, description: choice.description, price: choice.price }]
      }
      return current.map((piece) =>
        piece.name === choice.name ? { ...piece, quantity: piece.quantity + 1 } : piece
      )
    })
    setPickError("")
  }

  const removePiece = (choice: BoxChoice) => {
    setPicked((current) => {
      const existing = current.find((piece) => piece.name === choice.name)
      if (!existing || existing.quantity <= 0) return current
      if (existing.quantity === 1) {
        return current.filter((piece) => piece.name !== choice.name)
      }
      return current.map((piece) =>
        piece.name === choice.name ? { ...piece, quantity: piece.quantity - 1 } : piece
      )
    })
    setPickError("")
  }

  const slots = picked.flatMap((piece) =>
    Array.from({ length: piece.quantity }, () => piece)
  )

  const handleAddToCart = () => {
    if (!product) return

    if (product.category === "build") {
      if (filled !== 4) {
        setPickError("Choose 4 cookies to fill the box.")
        return
      }
      onAdd({ ...product, inclusions: picked, price: totalPrice })
    } else {
      onAdd(product)
    }

    setPicked([])
    setPickError("")
    setOpen(false)
  }

  const boxLabel = product?.category === "preset"
    ? "Ready-made box"
    : product?.category === "build"
      ? "You choose the pieces"
      : "Just this one"


  const onClose = () => {
    setOpen(false)
    setPicked([])
    setPickError("")
  }

  const piecesTotal = picked.reduce((sum, piece) => sum + piece.price * piece.quantity, 0)
  const totalPrice = (product?.price ?? 0) + piecesTotal;

  const addedBreakdown =
  product?.category === "build" && slots.length > 0
    ? `(${slots.map((piece) => `+${piece.price}`).join("")})`
    : ""

  return (
    <Dialog open={open} onOpenChange={onClose} >
      <DialogContent className=" sm:w-full sm:max-w-3xl">
      <DialogTitle>
        <p className="text-2xl font-bold">{product?.name}</p>
        <p className="text-sm text-muted-foreground">{product?.notes}</p>
      </DialogTitle>
      <DialogDescription className="flex gap-3 justify-between">
        <div className="w-1/2">
          {product?.category === "build" ? (
            <div className="w-full h-full object-cover gap-2">
              {product?.choices.map((choice) => {
                const count = picked.find((piece) => piece.name === choice.name)?.quantity ?? 0
                return (
                <div key={choice.name} className="flex items-center gap-2">
                  <div className="flex items-center gap-2 w-full ">

                    <img src={choice.image} alt={choice.imageAlt} width={100} height={100} />
                    <div className="flex flex-col  gap-2">
                      <p>{choice.name}</p>
                      <p className="text-xs opacity-80 text-muted-foreground">{choice.description}</p>
                    </div>

                    <div className="flex  items-center gap-2 ml-auto">
                      <Button variant="outline" size="icon" className="size-8 " onClick={() => removePiece(choice)}>-</Button>
                    <p>{count}</p>
                    <Button variant="outline" size="icon" className="size-8 " onClick={() => addPiece(choice)}>+</Button>
                    </div>

                  </div>
                </div>
                )
              })}
            </div>
          ): (
            <img
            src={product?.image}
            alt={product?.name}
            width={1000}
            height={1000}
            className="w-full h-full object-cover"
          />
          )}
        
        </div>
        <div className="bg-[#F1EBE2] w-1/2 gap-3 p-4 flex flex-col">
          <p className="text-lg font-bold">What's in the box?</p>
          <p className="text-sm text-muted-foreground">{boxLabel}</p>
          {product?.category === "build" ? (
            <>
            <div className="grid grid-cols-2 place-items-center gap-4 flex-1">
              {Array.from({ length: 4 }, (_, index) =>{
              
              const piece = slots[index]
              const choice = product?.choices.find((c) => c.name === piece?.name)
              
              return(   
                <div key={index}>
                  {choice ? (
                    <img
                      src={choice.image}
                      alt={choice.imageAlt}
                      className="size-full object-cover"
                    />
                  ) : (
                  <div
                    aria-label="Empty spot"
                    className="size-28 rounded-full border-2 border-dashed border-[#8a6a4a] bg-white flex items-center justify-center"
                  >
                      <p className="text-2xl text-[#8a6a4a]">+</p>
                  </div>
                )}
                </div>
              )
            })}
            </div>  
            <p className="text-sm text-muted-foreground mt-3">A box of your favorite cookies</p>
            <p className="text-xs text-muted-foreground">Choose 4 cookies to fill the box</p>
            {pickError ? <p className="text-sm text-destructive">{pickError}</p> : null}
            </>
          ): (
            <div className="flex flex-col gap-4 flex-1">
              {product?.inclusions.map((piece) => (  
                <div key={piece.name} className="flex gap-2">
                  <div className="bg-white rounded-full size-8 flex items-center justify-center font-bold">{piece.quantity}</div>
                  <div>
                  <p>{piece.name}</p>
                  <p className="text-xs text-muted-foreground">{piece.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogDescription>
      <DialogFooter className="flex items-center sm:justify-between">
        
        <p>{formatPrice(totalPrice ?? 0)} {addedBreakdown}</p>
        <Button onClick={handleAddToCart}>Add to order</Button>
      </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
