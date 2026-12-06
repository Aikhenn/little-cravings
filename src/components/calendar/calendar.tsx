import { useState } from "react"
import { isAvailableDate, isOpenDay, isoDate, parseIso } from "@/schedule"
import { cn } from "cn"
import { weekdays } from "@/constants"
import chevronLeft from "@/assets/icons/chevron-left.svg"
import chevronRight from "@/assets/icons/chevron-right.svg"

type CalendarProps = {
  date: string
  onSelect: (iso: string) => void
}

export function Calendar({ date, onSelect }: CalendarProps) {
  const selected = parseIso(date) ?? new Date()
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(selected.getFullYear(), selected.getMonth(), 1),
  )

  const today = new Date()
  const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1)
  const lastMonth = new Date(today.getFullYear(), today.getMonth() + 6, 1)
  const canGoBack = visibleMonth > currentMonth
  const canGoForward = visibleMonth < lastMonth
  const year = visibleMonth.getFullYear()
  const month = visibleMonth.getMonth()
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells: Array<Date | null> = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => new Date(year, month, index + 1)),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  const monthLabel = visibleMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })

  return (
    <div className="rounded-[20px] border border-border bg-card p-4 shadow-[0px_8px_28px_0px_rgba(107,71,36,0.04)] md:flex-1 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none xl:max-w-116">
      <h2 className="text-[15px] font-semibold">Choose a date</h2>
      <div className="mt-5 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <p className="text-[17px] font-semibold">{monthLabel}</p>
          <div className="flex gap-2">
            <button
              type="button"
              className={cn(
                "flex size-8 items-center justify-center rounded-lg",
                canGoBack ? "border border-border" : "opacity-35",
              )}
              aria-label="Previous month"
              disabled={!canGoBack}
              onClick={() => setVisibleMonth(new Date(year, month - 1, 1))}
            >
              <img src={chevronLeft} alt="" width={20} height={20} />
            </button>
            <button
              type="button"
              className={cn(
                "flex size-8 items-center justify-center rounded-lg",
                canGoForward ? "border border-border" : "opacity-35",
              )}
              aria-label="Next month"
              disabled={!canGoForward}
              onClick={() => setVisibleMonth(new Date(year, month + 1, 1))}
            >
              <img src={chevronRight} alt="" width={20} height={20} />
            </button>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5" role="group" aria-label={monthLabel}>
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-muted-foreground">
            {weekdays.map((weekday, index) => (
              <span key={`${weekday}-${index}`} className="min-w-0">
                {weekday}
              </span>
            ))}
          </div>
          <div className="grid min-w-0 grid-cols-7 gap-1">
            {cells.map((day, index) => {
              if (!day) return <span key={`empty-${index}`} className="h-10 min-w-0 md:h-11" />
              const iso = isoDate(day)
              const available = isAvailableDate(iso)
              const isSelected = iso === date
              const open = isOpenDay(day)
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={!available}
                  aria-pressed={isSelected}
                  aria-label={`${day.toLocaleDateString("en-US", { month: "long", day: "numeric" })}${available ? "" : ", unavailable"}`}
                  className={cn(
                    "flex h-10 min-w-0 w-full flex-col items-center justify-center rounded-lg px-0 text-sm md:h-11",
                    isSelected && "border border-primary bg-accent font-semibold text-primary",
                    !isSelected && available && "bg-muted text-primary",
                    !available && "text-faded",
                  )}
                  onClick={() => onSelect(iso)}
                >
                  {day.getDate()}
                  {available && open && !isSelected ? (
                    <span className="mt-0.5 size-0.75 rounded-full bg-primary" />
                  ) : null}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-primary" />
            Available
          </span>
          <span>Faded dates unavailable</span>
        </div>
      </div>
    </div>
  )
}
