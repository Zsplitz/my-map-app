import { auth } from "@/lib/auth"
import prismas from "@/lib/prisma"
import { headers } from "next/headers"

export async function GET() {
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session) {
        return Response.json({ success: false, message: "Unauthorized" }, { status: 401 })
    }
    // Fetch user info from the database
    const user = await prismas.user.findUnique({
        where: { id: session.user.id },
        select: { id: true, name: true, email: true }
    })
    if (!user) {
        return Response.json({ success: false, message: "User not found" }, { status: 404 })
    }
    return Response.json({ success: true, user })
}
