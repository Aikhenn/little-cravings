import mixedBoxPhoto from "@/assets/home/mixed-box.png"
import chocolateChunkPhoto from "@/assets/home/chocolate-chunk.png"
import raspberryCloudPhoto from "@/assets/home/raspberry-cloud.png"
import browniePhoto from "@/assets/home/brownie.png"
import brownButterPhoto from "@/assets/home/brown-butter.png"

export const headerNavLinks = [
  {
    to: "/",
    label: "Home",
  },
  {
    to: "/treats",
    label: "Our Treats",
  },
  {
    to: "/story",
    label: "Our Story",
  },
  {
    to: "/Reviews",
    label: "Reviews",
  },
  {
    to: "/contact",
    label: "Contact Us",
  }
] as const

export const orderProgressSteps = [
  { number: 1, label: "Date", href: "/orders/date", nextLabel: "Proceed to Details", formId: "date-form" },
  { number: 2, label: "Details", href: "/orders/details", nextLabel: "Review Order", formId: "details-form" },
  { number: 3, label: "Review", href: "/orders/review", nextLabel: "Proceed to Payment", formId: "review-form" },
  { number: 4, label: "Payment", href: "/orders/payment", nextLabel: "Complete", formId: "payment-form" },

] as const

export const weekdays = ["S", "M", "T", "W", "T", "F", "S"] as const

export {
  provinces,
  getCitiesByProvince,
  METRO_MANILA_CODE,
  type LocationOption,
} from "./locations"

export const storageKey = "little-cravings-order"

export type HomeProduct = {
  image: string
  imageAlt: string
  badge?: string
  name: string
  notes: string
  details: string
  action: string
}

export const featuredProducts: HomeProduct[] = [
  {
    image: mixedBoxPhoto,
    imageAlt: "An open box of assorted cookies",
    badge: "MAKE IT YOURS",
    name: "The Little Mixed Box",
    notes: "Your flavors. Your perfect six.",
    details: "6 cookies · $24",
    action: "Build a box ↗",
  },
  {
    image: chocolateChunkPhoto,
    imageAlt: "Chocolate chunk cookies on a plate",
    badge: "BESTSELLER",
    name: "Chocolate Chunk",
    notes: "Dark chocolate · flaky sea salt",
    details: "4 cookies · $18",
    action: "Choose a box ↗",
  },
  {
    image: raspberryCloudPhoto,
    imageAlt: "Raspberry and white chocolate cookies on a plate",
    badge: "A LITTLE FRUITY",
    name: "Raspberry Cloud",
    notes: "Raspberry · white chocolate",
    details: "4 cookies · $18",
    action: "Choose a box ↗",
  },
]

export const favoriteProducts: HomeProduct[] = [
  featuredProducts[1],
  {
    image: browniePhoto,
    imageAlt: "Two rich chocolate brownie squares",
    name: "Fudge Brownie Duo",
    notes: "Two rich, deeply chocolatey squares",
    details: "2 brownies · $8",
    action: "View bake ↗",
  },
  {
    image: brownButterPhoto,
    imageAlt: "Golden brown butter cookies on a plate",
    name: "Brown Butter Bliss",
    notes: "Toasty butter · caramel notes",
    details: "4 cookies · $18",
    action: "Choose a box ↗",
  },
]

export const paymentMethods = [
  {
    value: "gcash",
    label: "Gcash",
  },
  {
    value: "paymaya",
    label: "PayMaya",
  },
  {
    value: "bank",
    label: "Bank",
  }
]