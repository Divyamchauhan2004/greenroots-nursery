import Link from 'next/link'
import { Calendar } from 'lucide-react'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const CALENDAR = [
  { fruit: '🥭 Alphonso Mango', months: [3,4,5], color: 'bg-yellow-300' },
  { fruit: '🍊 Persimmon', months: [9,10,11], color: 'bg-orange-300' },
  { fruit: '🫐 Wild Jamun', months: [5,6], color: 'bg-purple-300' },
  { fruit: '🍈 Litchi', months: [4,5], color: 'bg-pink-300' },
  { fruit: '🐉 Dragon Fruit', months: [5,6,7,8,9], color: 'bg-red-300' },
  { fruit: '🍑 Plum', months: [4,5,6], color: 'bg-rose-300' },
]

export default function FruitCalendarSection() {
  const curMonth = new Date().getMonth()
  return (
    <section className="py-20 bg-cream-50 dark:bg-forest-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="badge-organic mb-4 inline-flex"><Calendar className="w-3 h-3" /> Availability</span>
          <h2 className="section-title">Fruit Season Calendar</h2>
          <p className="section-subtitle mx-auto mt-2">Know when your favourite fruits are in season</p>
        </div>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-sage-100 dark:border-forest-800">
                <th className="text-left p-4 text-sm font-medium text-sage-600 dark:text-sage-400 w-40">Fruit</th>
                {MONTHS.map((m, i) => (
                  <th key={m} className={`p-2 text-xs font-medium text-center w-12 ${i === curMonth ? 'text-forest-600 font-bold' : 'text-sage-400'}`}>
                    {m}
                    {i === curMonth && <div className="w-1 h-1 bg-forest-600 rounded-full mx-auto mt-1" />}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CALENDAR.map(row => (
                <tr key={row.fruit} className="border-b border-sage-50 dark:border-forest-800 hover:bg-sage-50 dark:hover:bg-forest-900 transition-colors">
                  <td className="p-4 text-sm font-medium text-forest-800 dark:text-forest-100">{row.fruit}</td>
                  {MONTHS.map((_, i) => (
                    <td key={i} className="p-1 text-center">
                      {row.months.includes(i) ? (
                        <div className={`w-6 h-6 ${row.color} rounded-full mx-auto opacity-80`} />
                      ) : null}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-center mt-6">
          <Link href="/calendar" className="text-forest-600 dark:text-forest-400 font-medium text-sm hover:text-forest-700 underline">
            View Complete Availability Calendar →
          </Link>
        </div>
      </div>
    </section>
  )
}
