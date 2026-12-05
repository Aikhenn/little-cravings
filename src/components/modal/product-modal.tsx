import { formatPrice, type Bake, type BoxChoice, type BoxLine } from "@/bakes";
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
  const [selectedChoices, setSelectedChoices] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(0);
  const [picked,setPicked] = useState<BoxLine[]>([]);

   const addPiece = (choice: BoxChoice) => {
     setPicked((current) => {
      const filled = current.reduce((sum, line) => sum + line.quantity, 0)
      if (filled >= 4) return current

      const existing = current.find((line) => line.name === choice.name)
      if (!existing) {
        return [...current, { quantity: 1, name: choice.name, description: choice.description }]
      }
      return current.map((line) =>
        line.name === choice.name ? { ...line, quantity: line.quantity + 1 } : line
      )
    })

    console.log("picked", picked);

  }

  const removePiece = (choice: BoxChoice) => {
     setPicked((current) => {

      const existing = current.find((line) => line.name === choice.name)
      if (!existing || existing.quantity <= 0) return current

      return current.map((line) =>
        line.name === choice.name ? { ...line, quantity: line.quantity - 1 } : line
      )
    })

    console.log(picked);
  }

  const slots = picked.flatMap((line) =>
    Array.from({ length: line.quantity }, () => line)
  )
  
  function handleAddToCart() {
    if (!product) return;
    onAdd(product);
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
  }

  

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
              {product?.choices.map((line) => {
                const count = picked.find((product) => product.name === line.name)?.quantity ?? 0
                return (
                <div key={line.name} className="flex items-center gap-2">
                  <div className="flex items-center gap-2 w-full ">

                    <img src={line.image} alt={line.imageAlt} width={100} height={100} />
                    <div className="flex flex-col  gap-2">
                      <p>{line.name}</p>
                      <p className="text-xs opacity-80 text-muted-foreground">{line.description}</p>
                    </div>

                    <div className="flex  items-center gap-2 ml-auto">
                      <Button variant="outline" size="icon" className="size-8 " onClick={() => removePiece(line)}>-</Button>
                    <p>{count}</p>
                    <Button variant="outline" size="icon" className="size-8 " onClick={() => addPiece(line)}>+</Button>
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
                <>
                  {choice ? (
                    <img
                      src={choice.image}
                      alt={choice.imageAlt}
                      className="size-full object-cover"
                    />
                  ) : (
                  <div
                    key={index}
                    aria-label="Empty spot"
                    className="size-28 rounded-full border-2 border-dashed border-[#8a6a4a] bg-white flex items-center justify-center"
                  >
                    {/* <Cookie className="size-10 text-[#8a6a4a] opacity-40" /> */}
            
                      <p className="text-2xl text-[#8a6a4a]">+</p>
                
                  </div>
                )}
                </>
              )
            })}
            </div>  
            <p className="text-sm text-muted-foreground mt-3">A box of your favorite cookies</p>
            <p className="text-xs text-muted-foreground">Choose 4 cookies to fill the box</p>
            </>
          ): (
            <div className="flex gap-4 flex-1">
              {product?.inclusions.map((line) => (  
                <div key={line.name} className="flex  gap-2">
                  <div className="bg-white rounded-full size-8 flex items-center justify-center font-bold">{line.quantity}</div>
                  <div>
                  <p>{line.name}</p>
                  <p className="text-xs text-muted-foreground">{line.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
  
        </div>
      </DialogDescription>
      <DialogFooter className="flex items-center sm:justify-between">
        <p>{formatPrice(product?.price ?? 0)} </p>
        <Button onClick={handleAddToCart}>Add to Cart</Button>
      </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
