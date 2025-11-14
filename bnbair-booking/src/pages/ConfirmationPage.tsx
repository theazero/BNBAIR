import { Booking } from '../types'

type ConfirmationPageProps = {
  booking: Booking
  onBack: () => void
}

export default function ConfirmationPage({ booking, onBack }: ConfirmationPageProps) {
  return (
    <div className="gradient-hero min-h-screen flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-lg max-w-md w-full p-6 text-center space-y-4">
        <h1 className="text-2xl font-bold">Booking confirmed 🎉</h1>

        <p className="text-gray-700">
          Your creative stay in <strong>{(booking as any).city}</strong> is booked.
        </p>

        <div className="bg-gray-50 rounded-xl p-4 text-left text-sm space-y-1">
          <div>
            <span className="font-semibold">Where:</span>{' '}
            {(booking as any).city} – {(booking as any).title}
          </div>
          <div>
            <span className="font-semibold">Dates:</span>{' '}
            {(booking as any).checkIn} → {(booking as any).checkOut}
          </div>
          <div>
            <span className="font-semibold">Guests:</span>{' '}
            {(booking as any).guests}
          </div>
          <div>
            <span className="font-semibold">Total:</span>{' '}
            {(booking as any).totalPrice} €
          </div>
        </div>

        <button
          onClick={onBack}
          className="mt-2 w-full bg-indigo-600 text-white py-2 rounded-lg"
        >
          Back to home
        </button>
      </div>
    </div>
  )
}
