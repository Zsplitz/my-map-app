import { auth } from '@/lib/auth'
import { redirect, RedirectType } from 'next/navigation'
import { headers } from 'next/headers'
import { BookingCalendar } from '@/components/booking-calendar'
import prisma from '@/lib/prisma'



export default async function ProtectedPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    redirect('/login', RedirectType.push)
  }
  const data = await prisma.resource.findMany()
  const bookings = await prisma.booking.findMany({
    where: { userId: session.user.id },
  })
  console.log("User's bookings:", bookings)
  return (
    <div><BookingCalendar resource={data}></BookingCalendar>
      {bookings.map(booking => (
        <div key={booking.id}>
          <p>Booking ID: {booking.id}</p>
          <p>Date: {new Date(booking.date).toLocaleDateString()}</p>
          <p>Resource ID: {booking.resourceId}</p>
        </div>
      ))}
    </div>


  )
}
