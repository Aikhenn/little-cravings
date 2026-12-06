import type { Bake } from "@/bakes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "./ui/button";
import { formatPrice } from "@/bakes";


 interface ProductCardProps {
  product: Bake;
  onProductClick: (product: Bake) => void;
 }

export function ProductCard({ product, onProductClick}: ProductCardProps) {
  const isBuild = product.category === "build";

  return (
    <Card className="w-full max-w-2xs">
      <CardHeader className="flex h-50 overflow-hidden  items-center justify-center">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="size-full object-cover"
        />
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <CardTitle className="flex justify-between">
          <p>{product.name}</p>
          <p className="text-xl text-muted-foreground font-black">{formatPrice(product.price)}</p>
          </CardTitle>
        <CardDescription>

          {product.notes}

        </CardDescription>
        <div className="flex items-center justify-between">

          {isBuild ? (
            <Button variant="outline" className="flex-1" onClick={() => onProductClick(product)}>Build </Button>
          ): (
             <Button className="flex-1" onClick={() => onProductClick(product)}>Add to Cart</Button>
       
          )}
        </div>
      </CardContent>
    </Card>
  );
}