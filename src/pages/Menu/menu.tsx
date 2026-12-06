import { useEffect, useState } from "react"
import { bakes,  type Bake, type MenuCategoryId, menuCategories } from "@/bakes"
import { useOrder } from "@/order-context"
import infoIcon from "@/assets/icons/info.svg"
import { ProductCard } from "@/components/product-card"
import { ProductModal } from "@/components/modal/product-modal"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@base-ui/react"


export function Menu() {
  const { addBake } = useOrder()
  const [category, setCategory] = useState<MenuCategoryId>("all")
  const [selected, setSelected] = useState<Bake | null>(null)
  const [openModal, setOpenModal] = useState(false)

  const visible = category === "all"
    ? bakes
    : bakes.filter((bake) => bake.category === category)

  useEffect(() => {
    document.title = "Choose your bakes · little cravings"
  }, [])

  const onProductClick = (product: Bake) => {
    setSelected(product)
    setOpenModal(true)
  }


  return (
    <div className="min-h-svh bg-background text-foreground">
      <main
        id="menu"
        className="mx-auto flex w-full max-w-720 flex-col gap-6 px-5 pt-6 pb-10 md:gap-7 md:px-10 md:pt-8 md:pb-12 xl:px-20 xl:pt-10"
      >
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-10">
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <h1 className="font-heading text-[32px] leading-[1.18] md:text-[44px]">Choose your bakes</h1>
            <p className="text-sm leading-normal text-muted-foreground">
              Add your favorites,s one box at a time.
            </p>
          </div>
        
        </div>

        <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:gap-8">
          <div className="flex min-w-0 flex-1 flex-col gap-6">

            <Tabs
              value={category}
              onValueChange={(value) => setCategory(value)}
            >
              <TabsList    
                aria-label="Menu categories"
                className="flex gap-1"
              >
            
               {menuCategories.map((item) => (
                  <TabsTrigger key={item.id} value={item.id}>
                    {item.label}
                  </TabsTrigger>
                ))}
              </TabsList>
         
              <Separator className="h-px w-full bg-border" />


              {/* <p className="text-sm text-muted-foreground">No bakes in this category yet.</p> */}

          
              <TabsContent value={category} className="flex flex-wrap gap-4 justify-start">
              {
                visible.map((bake) => (
                  <ProductCard key={bake.id} product={bake} onProductClick={onProductClick} />
                ))
              }
              </TabsContent>
              </Tabs>

            


            <p className="flex items-start gap-2.5 text-[11px] leading-normal text-muted-foreground">
              <img src={infoIcon} alt="" width={16} height={16} className="mt-0.5" />
              Our kitchen handles wheat, milk, eggs, soy, and tree nuts.
            </p>
          </div>

        </div>


      </main>
      <ProductModal
        open={openModal}
        setOpen={setOpenModal}
        product={selected ?? null}
        onAdd={addBake}
      />
    </div>
  );
}
