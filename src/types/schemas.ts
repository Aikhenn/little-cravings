import { isAvailableDate, isOrderHour, type OrderHour } from "@/schedule";
import * as z from "zod";

export const dateSchema = z.object({
	fulfillment: z.enum(["pickup", "delivery"], { message: "Fullfillment is required" }),
	date: z.string().refine(isAvailableDate, "Choose a date for your order" ),
	time: z.custom<OrderHour>(isOrderHour, "Choose a time for your order"),
	province: z.string(),
	city: z.string(),
	barangay: z.string(),
	street: z.string(),
	instructions: z.string().optional(),
})
.refine((data)  => data.fulfillment === "pickup" || data.province !== "", {
		path: ["province"],
		message: "Province is required for delivery",
	})
.refine((data) => data.fulfillment === "pickup" || data.city !== "", {
		path: ["city"],
		message: "City is required for delivery",
	})
.refine((data) => data.fulfillment === "pickup" || data.barangay !== "", {
		path: ["barangay"],
		message: "Barangay is required for delivery",
	})
.refine((data) => data.fulfillment === "pickup" || data.street !== "", {
		path: ["street"],
		message: "Street is required for delivery",
	})

	export type DateValues = z.infer<typeof dateSchema>