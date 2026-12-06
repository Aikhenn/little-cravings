import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import { Panel } from "@/components/panel";
import { Container } from "@/components/container";
import { OrderProgress } from "@/components/order-progress";
import { Calendar } from "@/components/calendar/calendar";
import { useOrder } from "@/order-context";
import {
  formatOrderDate,
  fulfillmentDetail,
  isOrderHour,
  orderHourLabel,
  orderHours,
  shopAddress,
} from "@/schedule";
import { getCitiesByProvince, provinces } from "@/constants";
import storeIcon from "@/assets/icons/store.svg";
import truckIcon from "@/assets/icons/truck.svg";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

function composeAddress(parts: {
  street: string
  barangay: string
  city: string
  province: string
  instructions: string
}) {
  return [parts.street, parts.barangay, parts.city, parts.province, parts.instructions]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(", ")
}

export function DatePage() {
  const { order, setDetails } = useOrder();
  const { date, type: fulfillment, time } = order.details;
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [street, setStreet] = useState("");
  const [barangay, setBarangay] = useState("");
  const [instructions, setInstructions] = useState("");

  useEffect(() => {
    document.title = "When would you like your order? · little cravings";
  }, []);

  const cities = province ? getCitiesByProvince(province) : [];

  function updateAddress(next: {
    street?: string
    barangay?: string
    city?: string
    province?: string
    instructions?: string
  }) {
    const parts = {
      street: next.street ?? street,
      barangay: next.barangay ?? barangay,
      city: next.city ?? city,
      province: next.province ?? province,
      instructions: next.instructions ?? instructions,
    }
    setDetails({ address: composeAddress(parts) })
  }

  return (
    <Container>
      <OrderProgress current={1} />
      <div className="flex flex-col gap-3">
        <h1 className="font-heading text-[32px] leading-[1.18] md:text-[44px]">
          When would you like your order?
        </h1>
        <p className="text-sm leading-normal text-muted-foreground">
          Choose your day, then delivery or pickup.
        </p>
      </div>

      <Panel className="gap-6 md:gap-7">
        <div className="flex flex-col gap-6 md:flex-row md:gap-12">
          <Calendar date={date} onSelect={(next) => setDetails({ date: next })} />

          <div className="hidden w-px self-stretch bg-border md:block" />

          <div className="flex flex-1 flex-col gap-3">
            <h2 className="text-[15px] font-semibold">
              How would you like it?
            </h2>
            <Tabs
              value={fulfillment}
              onValueChange={(value) =>
                setDetails({ type: value as "delivery" | "pickup" })
              }
            >
              <TabsList className="w-full py-5">
                <TabsTrigger value="delivery" className="gap-2 py-4">
                  <img src={truckIcon} alt="" width={20} height={20} />
                  Delivery
                </TabsTrigger>
                <TabsTrigger value="pickup" className="gap-2 py-4">
                  <img src={storeIcon} alt="" width={20} height={20} />
                  Pickup
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex flex-col gap-1.5 pt-1">
              <p className="text-sm font-medium">What time?</p>
              <Select
                items={orderHours.map((hour) => ({
                  value: hour.id,
                  label: hour.label,
                }))}
                value={time}
                onValueChange={(value) => {
                  if (isOrderHour(value)) setDetails({ time: value })
                }}
              >
                <SelectTrigger className="h-12 w-full">
                  <SelectValue placeholder="Choose a time" />
                </SelectTrigger>
                <SelectContent>
                  {orderHours.map((hour) => (
                    <SelectItem key={hour.id} value={hour.id}>
                      {hour.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {fulfillment === "delivery" && (
              <div className="flex flex-col gap-3 pt-1">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <p className="text-sm font-medium">Province</p>
                    <Select
                      items={provinces}
                      value={province || null}
                      onValueChange={(value) => {
                        const nextProvince = value ?? ""
                        setProvince(nextProvince)
                        setCity("")
                        updateAddress({ province: nextProvince, city: "" })
                      }}
                    >
                      <SelectTrigger className="h-12 w-full">
                        <SelectValue placeholder="Choose a province" />
                      </SelectTrigger>
                      <SelectContent>
                        {provinces.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <p className="text-sm font-medium">City</p>
                    <Select
                      items={cities}
                      value={city || null}
                      onValueChange={(value) => {
                        const nextCity = value ?? ""
                        setCity(nextCity)
                        updateAddress({ city: nextCity })
                      }}
                      disabled={!province}
                    >
                      <SelectTrigger className="h-12 w-full">
                        <SelectValue placeholder={province ? "Choose a city" : "Choose a province first"} />
                      </SelectTrigger>
                      <SelectContent>
                        {cities.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                  <div className="flex flex-col gap-1.5">
                    <p className="text-sm font-medium">Barangay</p>
                    <Input
                      type="text"
                      placeholder="Choose a barangay"
                      value={barangay}
                      onChange={(event) => {
                        const nextBarangay = event.target.value
                        setBarangay(nextBarangay)
                        updateAddress({ barangay: nextBarangay })
                      }}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <p className="text-sm font-medium">Street address</p>
                    <Input
                      type="text"
                      placeholder="House number, street, barangay"
                      value={street}
                      onChange={(event) => {
                        const nextStreet = event.target.value
                        setStreet(nextStreet)
                        updateAddress({ street: nextStreet })
                      }}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <p className="text-sm font-medium">Landmark / Notes</p>
                    <Textarea
                      placeholder="Additional instructions"
                      value={instructions}
                      onChange={(event) => {
                        const nextInstructions = event.target.value
                        setInstructions(nextInstructions)
                        updateAddress({ instructions: nextInstructions })
                      }}
                    />
                  </div>
              </div>
            )}
            {fulfillment === "pickup" ? (
              <div className="flex flex-col gap-1.5 pt-1">
                <p className="text-[13px] font-medium text-primary">
                  {formatOrderDate(date)} · {orderHourLabel(time)}
                </p>
                <p className="text-xs leading-normal text-muted-foreground">
                  {shopAddress}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="h-px bg-border" />

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div aria-live="polite">
              <p className="text-sm font-semibold">{formatOrderDate(date)}</p>
              <p className="text-xs text-muted-foreground">
                {fulfillmentDetail(fulfillment, time)}
              </p>
            </div>
            <Link
              to="/orders/details"
              className={buttonVariants({
                className:
                  "h-13 w-full rounded-lg border-[#9a4e35] bg-primary text-sm hover:bg-primary/90 md:w-50",
              })}
            >
              Order details →
            </Link>
          </div>
          <p className="text-center text-[11px] text-muted-foreground md:text-right">
            Next: choose your bakes. No details needed yet.
          </p>
        </div>
      </Panel>
    </Container>
  );
}
