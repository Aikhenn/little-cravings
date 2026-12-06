import brownButterPhoto from "@/assets/home/brown-butter.png"
import chocolateChunkPhoto from "@/assets/home/chocolate-chunk.png"
import lemonSundayPhoto from "@/assets/home/lemon-sunday.png"
import mixedBoxPhoto from "@/assets/home/mixed-box.png"
import raspberryCloudPhoto from "@/assets/home/raspberry-cloud.png"
import ChocochipPhoto from "@/assets/products/chocochip.png"
import SmorePhoto from "@/assets/products/Smores.png"
import RedVelvetPhoto from "@/assets/products/RedVelvet.png"
import BiscoffPhoto from "@/assets/products/Biscoff.png"


export type ProductCategory = "cookie" | "graham" | "donut"

export type Product = {
  id: string
  name: string
  category: ProductCategory
  description: string
  price: number
  image: string
  imageAlt: string
}

export type BundleType = "preset" | "build"

export type Bundle = {
  id: string
  name: string
  type: BundleType
  pieceCount: number
  allowedCategories: ProductCategory[]
  description: string
  price: number
  image: string
  imageAlt: string
}

export type BundleItem = {
  bundleId: string
  productId: string
  quantity: number
}

export const products: Product[] = [
  {
    id: "choco-chip",
    name: "Choco Chip",
    category: "cookie",
    description: "Chocolate chip cookie",
    price: 18,
    image: ChocochipPhoto,
    imageAlt: "Chocolate chip cookies",
  },
  {
    id: "smores",
    name: "S'mores",
    category: "cookie",
    description: "S'mores cookie",
    price: 18,
    image: SmorePhoto,
    imageAlt: "S'mores cookies",
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    category: "cookie",
    description: "Red velvet cookie",
    price: 18,
    image: RedVelvetPhoto,
    imageAlt: "Red velvet cookies",
  },
  {
    id: "biscoff",
    name: "Biscoff",
    category: "cookie",
    description: "Biscoff cookie",
    price: 18,
    image: BiscoffPhoto,
    imageAlt: "Biscoff cookies",
  },
  {
    id: "graham-nest",
    name: "Graham Nest",
    category: "graham",
    description: "Graham nest",
    price: 16,
    image: lemonSundayPhoto,
    imageAlt: "Graham nests",
  },
]

export const bundles: Bundle[] = [
  {
    id: "choco-chip-4",
    name: "Choco Chip, 4 pieces",
    type: "preset",
    pieceCount: 4,
    allowedCategories: [],
    description: "Four chocolate chip cookies",
    price: 72,
    image: raspberryCloudPhoto,
    imageAlt: "A box of chocolate chip cookies",
  },
  {
    id: "cookie-mix-4",
    name: "Cookie mix, 4 pieces",
    type: "preset",
    pieceCount: 4,
    allowedCategories: [],
    description: "Choco Chip and S'mores",
    price: 72,
    image: mixedBoxPhoto,
    imageAlt: "A box of mixed cookies",
  },
  {
    id: "graham-and-cookies-4",
    name: "Graham and cookies, 4 pieces",
    type: "preset",
    pieceCount: 4,
    allowedCategories: [],
    description: "Graham nests, Choco Chip, and S'mores",
    price: 72,
    image: lemonSundayPhoto,
    imageAlt: "A box of graham nests and cookies",
  },
  {
    id: "build-box-4",
    name: "Build your own box",
    type: "build",
    pieceCount: 4,
    allowedCategories: ["cookie"],
    description: "Choose any 4 pieces",
    price: 72,
    image: mixedBoxPhoto,
    imageAlt: "An open box of assorted bakes",
  },
]

export const bundleItems: BundleItem[] = [
  { bundleId: "choco-chip-4", productId: "choco-chip", quantity: 4 },
  { bundleId: "cookie-mix-4", productId: "choco-chip", quantity: 2 },
  { bundleId: "cookie-mix-4", productId: "smores", quantity: 2 },
  { bundleId: "graham-and-cookies-4", productId: "graham-nest", quantity: 2 },
  { bundleId: "graham-and-cookies-4", productId: "choco-chip", quantity: 1 },
  { bundleId: "graham-and-cookies-4", productId: "smores", quantity: 1 },
]

export type BoxPiece = {
  quantity: number
  name: string
  description: string
  price: number
}

export type BoxChoice = {
  name: string
  description: string
  image: string
  imageAlt: string
  price: number
}

type MenuBake = {
  id: string
  name: string
  notes: string
  detail: string
  price: number
  image: string
  imageAlt: string
  category: ProductCategory | BundleType
  inclusions: BoxPiece[]
  choices: BoxChoice[]
}

export type Bake = MenuBake

export type BakeCategory = Bake["category"]

export type OrderItem = {
  id: string
  bake: Bake
  quantity: number
}

export const menuCategories = [
  { id: "all", label: "All" },
  { id: "preset", label: "Ready-made boxes" },
  { id: "cookie", label: "Cookies" },
  { id: "graham", label: "Grahams" },
  { id: "donut", label: "Donuts" },
  { id: "build", label: "Build your own" },
] as const

export type MenuCategoryId = (typeof menuCategories)[number]["id"]

export const bakes: Bake[] = [
  ...products.map((product) => ({
    id: product.id,
    name: product.name,
    notes: product.description,
    detail: "1 piece",
    price: product.price,
    image: product.image,
    imageAlt: product.imageAlt,
    category: product.category,
    inclusions: [{ quantity: 1, name: product.name, description: product.description, price: product.price }],
    choices: [],
  })),
  ...bundles.map((bundle) => ({
    id: bundle.id,
    name: bundle.name,
    notes: bundle.description,
    detail: `${bundle.pieceCount} pieces`,
    price: bundle.price,
    image: bundle.image,
    imageAlt: bundle.imageAlt,
    category: bundle.type,
    inclusions: bundleItems
      .filter((item) => item.bundleId === bundle.id)
      .map((item) => {
        const included = products.find((product) => product.id === item.productId)
        return {
          quantity: item.quantity,
          name: included?.name ?? item.productId,
          description: included?.description ?? "",
          price: included?.price ?? 0,
        }
      }),
    choices: products
      .filter((product) => bundle.allowedCategories.includes(product.category))
      .map((product) => ({ name: product.name, description: product.description, image: product.image, imageAlt: product.imageAlt, price: product.price })),
  })),
]

export function formatPrice(amount: number) {
  return `₱${amount}`
}

export function orderItemsTotal(items: OrderItem[]) {
  return items.reduce((sum, item) => sum + item.bake.price * item.quantity, 0)
}
