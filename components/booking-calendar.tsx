"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import { Resource } from "@/lib/generated/prisma/client"


export function BookingCalendar({ resource }: { resource: Resource[] }) {
    const [date, setDate] = React.useState<Date | undefined>(new Date())
    const [resa, setResa] = React.useState<string>("")
    const [hotell] = React.useState<string>("")

    const handleSave = async () => {
        const res = await fetch("/api/bookings", {
            method: "POST",
            headers: { "Content-Type": "application/json", },
            body: JSON.stringify({
                date,
                resa,
            })
        })

    }

    return (
        <div className="space-y-6">
            <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-lg border"
                captionLayout="dropdown"
            />
            <div className="flex flex-col gap-4 max-w-xs">
                <label className="font-medium">Resa</label>
                <select
                    className="border rounded px-2 py-1"
                    value={resa}
                    onChange={e => setResa(e.target.value)}
                >
                    <option value="">Välj resurs</option>
                    {resource.map(opt => (
                        <option key={opt.id} value={opt.id}>{opt.name}</option>
                    ))}
                </select>

                <button
                    className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    onClick={handleSave}
                >
                    Spara
                </button>

            </div>
        </div>
    )
}
