import { useEffect, useState, type ReactNode } from "react"
import { createContext, useContext } from "react"
import { bakes, formatPrice, orderItemsTotal, type Bake, type BoxPiece, type OrderItem } from "@/bakes"
import {
  defaultOrderDate,
  defaultOrderHour,
  isAvailableDate,
  isOrderHour,
  type Fulfillment,
  type OrderHour,
} from "@/schedule"
import { storageKey } from "@/constants"
import { newId } from "./lib/utils"

export type OrderDetails = {
  name: string
  email: string
  number: string
  address: string
  fulfillment: Fulfillment
  instructions: string
  date: string
  time: OrderHour
  payment: string
}

export type Order = {
  id: string
  details: OrderDetails
  bakes: OrderItem[]
}

type OrderContextValue = {
  order: Order
  total: number
  count: number
  notice: string
  addBake: (bake: Bake) => void
  increaseItem: (itemId: string) => void
  removeOne: (itemId: string) => void
  removeBake: (itemId: string) => void
  clearOrder: () => void
  setDetails: (patch: Partial<OrderDetails>) => void
  announce: (message: string) => void
}

const OrderContext = createContext<OrderContextValue | null>(null)

function emptyDetails(): OrderDetails {
  return {
    name: "",
    email: "",
    number: "",
    address: "",
    fulfillment: "pickup",
    date: defaultOrderDate(),
    time: defaultOrderHour,
    payment: "",
  }
}

function emptyOrder(): Order {
  return {
    id: newId(),
    details: emptyDetails(),
    bakes: [],
  }
}

function isBoxPiece(value: unknown): value is BoxPiece {
  if (!value || typeof value !== "object") return false
  const piece = value as Record<string, unknown>
  return (
    typeof piece.quantity === "number" &&
    Number.isInteger(piece.quantity) &&
    piece.quantity > 0 &&
    typeof piece.name === "string" &&
    typeof piece.description === "string"
  )
}

function isStoredBake(value: unknown): value is Bake {
  if (!value || typeof value !== "object") return false
  const bake = value as Record<string, unknown>
  if (typeof bake.id !== "string" || !bakes.some((catalog) => catalog.id === bake.id)) return false
  if (typeof bake.name !== "string") return false
  if (typeof bake.price !== "number") return false
  if (!Array.isArray(bake.inclusions) || !bake.inclusions.every(isBoxPiece)) return false
  return true
}

function isStoredOrderItem(value: unknown): value is OrderItem {
  if (!value || typeof value !== "object") return false
  const record = value as Record<string, unknown>
  if (typeof record.id !== "string") return false
  if (
    typeof record.quantity !== "number" ||
    !Number.isInteger(record.quantity) ||
    record.quantity <= 0
  ) {
    return false
  }
  return isStoredBake(record.bake)
}

function isFulfillment(value: unknown): value is Fulfillment {
  return value === "pickup" || value === "delivery"
}

function storedOrder(): Order {
  const fallback = emptyOrder()
  try {
    const raw = sessionStorage.getItem(storageKey)
    if (!raw) return fallback
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fallback

    const record = parsed as Record<string, unknown>
    const id = typeof record.id === "string" && record.id ? record.id : fallback.id

    const detailsRaw =
      record.details && typeof record.details === "object" && !Array.isArray(record.details)
        ? (record.details as Record<string, unknown>)
        : {}

    const date =
      typeof detailsRaw.date === "string" && isAvailableDate(detailsRaw.date)
        ? detailsRaw.date
        : fallback.details.date

    const details: OrderDetails = {
      name: typeof detailsRaw.name === "string" ? detailsRaw.name : "",
      email: typeof detailsRaw.email === "string" ? detailsRaw.email : "",
      number: typeof detailsRaw.number === "string" ? detailsRaw.number : "",
      address: typeof detailsRaw.address === "string" ? detailsRaw.address : "",
      fulfillment: isFulfillment(detailsRaw.fulfillment) ? detailsRaw.fulfillment : fallback.details.fulfillment,
      date,
      time: isOrderHour(detailsRaw.time) ? detailsRaw.time : fallback.details.time,
      payment: typeof detailsRaw.payment === "string" ? detailsRaw.payment : "",
    }

    const orderBakes = Array.isArray(record.bakes) ? record.bakes.filter(isStoredOrderItem) : []

    return { id, details, bakes: orderBakes }
  } catch {
    return fallback
  }
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [order, setOrder] = useState<Order>(storedOrder)
  const [notice, setNotice] = useState("")
  const total = orderItemsTotal(order.bakes)
  const count = order.bakes.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    sessionStorage.setItem(storageKey, JSON.stringify(order))
  }, [order])

  function addBake(bake: Bake) {
    setOrder((current) => {
      let nextBakes: OrderItem[]
      if (bake.category === "build") {
        nextBakes = [...current.bakes, { id: newId(), bake, quantity: 1 }]
      } else {
        const existing = current.bakes.find((item) => item.bake.id === bake.id)
        nextBakes = existing
          ? current.bakes.map((item) =>
              item.bake.id === bake.id ? { ...item, quantity: item.quantity + 1 } : item
            )
          : [...current.bakes, { id: newId(), bake, quantity: 1 }]
      }
      setNotice(`Added 1 ${bake.name}. Your order is ${formatPrice(orderItemsTotal(nextBakes))}.`)
      return { ...current, bakes: nextBakes }
    })
  }

  function increaseItem(itemId: string) {
    setOrder((current) => {
      const target = current.bakes.find((item) => item.id === itemId)
      if (!target) return current
      const nextBakes = current.bakes.map((item) =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
      )
      setNotice(
        `Added 1 ${target.bake.name}. Your order is ${formatPrice(orderItemsTotal(nextBakes))}.`
      )
      return { ...current, bakes: nextBakes }
    })
  }

  function removeOne(itemId: string) {
    setOrder((current) => {
      const target = current.bakes.find((item) => item.id === itemId)
      if (!target) return current
      const nextBakes =
        target.quantity === 1
          ? current.bakes.filter((item) => item.id !== itemId)
          : current.bakes.map((item) =>
              item.id === itemId ? { ...item, quantity: item.quantity - 1 } : item
            )
      setNotice(
        `Removed 1 ${target.bake.name}. Your order is ${formatPrice(orderItemsTotal(nextBakes))}.`
      )
      return { ...current, bakes: nextBakes }
    })
  }

  function removeBake(itemId: string) {
    setOrder((current) => {
      const target = current.bakes.find((item) => item.id === itemId)
      if (!target) return current
      const nextBakes = current.bakes.filter((item) => item.id !== itemId)
      setNotice(
        `Removed ${target.bake.name}. Your order is ${formatPrice(orderItemsTotal(nextBakes))}.`
      )
      return { ...current, bakes: nextBakes }
    })
  }

  function clearOrder() {
    setOrder(emptyOrder())
  }

  function setDetails(patch: Partial<OrderDetails>) {
    setOrder((current) => {
      const next = { ...current.details, ...patch }
      if (patch.date !== undefined && !isAvailableDate(patch.date)) {
        next.date = current.details.date
      }
      if (patch.time !== undefined && !isOrderHour(patch.time)) {
        next.time = current.details.time
      }
      if (patch.fulfillment !== undefined && !isFulfillment(patch.fulfillment)) {
        next.fulfillment = current.details.fulfillment
      }
      return { ...current, details: next }
    })
  }

  return (
    <OrderContext.Provider
      value={{
        order,
        total,
        count,
        notice,
        addBake,
        increaseItem,
        removeOne,
        removeBake,
        clearOrder,
        setDetails,
        announce: setNotice,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}

export function useOrder() {
  const value = useContext(OrderContext)
  if (!value) throw new Error("useOrder must be used within OrderProvider")
  return value
}
