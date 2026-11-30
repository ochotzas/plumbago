import { Island } from "@plumbago/ui/island"
import { ScrollFade } from "@plumbago/ui/scroll-fade"

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const rota = [
  { name: "Ana", shifts: ["Lunch", "Lunch", "Off", "Dinner", "Dinner", "Double", "Off"] },
  { name: "Marco", shifts: ["Dinner", "Off", "Dinner", "Dinner", "Double", "Double", "Lunch"] },
  { name: "Priya", shifts: ["Off", "Lunch", "Lunch", "Lunch", "Off", "Dinner", "Dinner"] },
  { name: "Tomás", shifts: ["Double", "Dinner", "Off", "Off", "Dinner", "Lunch", "Lunch"] },
  { name: "Lena", shifts: ["Lunch", "Double", "Dinner", "Off", "Lunch", "Off", "Dinner"] },
  { name: "Yusuf", shifts: ["Off", "Off", "Lunch", "Double", "Dinner", "Dinner", "Double"] },
  { name: "Chloé", shifts: ["Dinner", "Lunch", "Double", "Lunch", "Off", "Lunch", "Off"] },
  { name: "Kenji", shifts: ["Lunch", "Dinner", "Lunch", "Dinner", "Double", "Off", "Off"] },
]

export default function ScrollFadeBothWays() {
  return (
    <Island variant="list" className="w-full max-w-md">
      <ScrollFade orientation="both" className="h-64">
        <table className="text-body">
          <thead>
            <tr className="text-caption font-semibold text-ink-2">
              <th className="px-4 pt-4 pb-2 text-left">Staff</th>
              {days.map((day) => (
                <th key={day} className="px-4 pt-4 pb-2 text-left">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rota.map((person) => (
              <tr key={person.name} className="border-t border-line">
                <td className="px-4 py-3 font-medium whitespace-nowrap text-ink">{person.name}</td>
                {person.shifts.map((shift, index) => (
                  <td key={days[index]} className={shift === "Off" ? "px-4 py-3 text-ink-3" : "px-4 py-3 text-ink"}>
                    {shift}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollFade>
    </Island>
  )
}
