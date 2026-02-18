import { auth } from "@/lib/auth"
import prismas from "@/lib/prisma"
import { headers } from "next/headers"

export async function POST(req: Request) {
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session) {
        return Response.json({ success: false, message: "Unauthorized" }, { status: 401 })
    }
    const { date, resa } = await req.json()
    console.log("Received booking:", { date, resa })
    const rows = await prismas.booking.create({
        data: {
            date: date,
            resourceId: resa,
            userId: session.user.id,
            id: crypto.randomUUID(),
        }
    })

    return Response.json({ success: true, message: "Booking received", booking: { date, resa } })

}