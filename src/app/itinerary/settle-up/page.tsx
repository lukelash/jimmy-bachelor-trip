import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { expenses, payer, people, repayments, type Person } from "@/lib/settle-up";

export const metadata: Metadata = { title: "Settle up" };

// Work in cents so the sums stay exact; leftover pennies stay with the payer
const cents = (dollars: number) => Math.round(dollars * 100);
const money = (c: number) => (c / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

function balance(person: Person) {
  const share = expenses.reduce((sum, { paid, split = [...people] }) => {
    return split.includes(person) ? sum + Math.floor(cents(paid) / split.length) : sum;
  }, 0);
  const repaid = repayments.filter((r) => r.from === person).reduce((sum, r) => sum + cents(r.amount), 0);
  return { share, repaid, owes: share - repaid };
}

const cell = "py-2 pl-3 text-right tabular-nums";

export default function SettleUpPage() {
  const total = expenses.reduce((sum, e) => sum + cents(e.paid), 0);

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8 p-4">
      <h1 className="font-serif text-3xl font-bold italic">Settle up</h1>

      <section aria-labelledby="owes">
        <h2 id="owes" className="mb-2 text-xl font-semibold">Who owes {payer}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-muted-foreground">
              <tr className="border-b">
                <th className="py-2 text-left font-medium">Name</th>
                <th className={`${cell} font-medium`}>Share</th>
                <th className={`${cell} font-medium`}>Paid back</th>
                <th className={`${cell} font-medium`}>Still owes</th>
              </tr>
            </thead>
            <tbody>
              {people.map((person) => {
                const { share, repaid, owes } = balance(person);
                return (
                  <tr key={person} className="border-b">
                    <th scope="row" className="py-2 text-left font-medium">{person}</th>
                    <td className={cell}>{money(share)}</td>
                    {person === payer ? (
                      <td colSpan={2} className={`${cell} text-muted-foreground`}>Fronted the costs</td>
                    ) : (
                      <>
                        <td className={cell}>{money(repaid)}</td>
                        <td className={`${cell} font-semibold`}>{money(owes)}</td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="paid">
        <h2 id="paid" className="mb-2 text-xl font-semibold">What {payer} paid</h2>
        <ul className="text-sm">
          {expenses.map(({ name, paid, split }) => (
            <li key={name} className="flex items-center justify-between gap-3 border-b py-2">
              <span>
                {name}
                {split && <span className="block text-muted-foreground">Split between {split.join(", ")}</span>}
              </span>
              {paid ? (
                <span className="tabular-nums">{money(cents(paid))}</span>
              ) : (
                <Badge variant="outline" className="text-muted-foreground">Nothing yet</Badge>
              )}
            </li>
          ))}
          <li className="flex justify-between py-2 font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{money(total)}</span>
          </li>
        </ul>
      </section>
    </div>
  );
}
