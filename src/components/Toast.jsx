export default function Toast({ msg }) {
  return (
    <div className="fixed bottom-7 right-7 z-50 animate-slide-up">
      <div className="bg-green-500 text-white px-6 py-3.5 rounded-xl shadow-2xl font-semibold text-sm flex items-center gap-2">
        {msg}
      </div>
    </div>
  )
}
