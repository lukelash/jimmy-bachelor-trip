import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { expenses, payer, people, repayments, type Person } from "@/lib/settle-up";

export const metadata: Metadata = { title: "Settle up" };

// Work in cents. Shares are rounded down (the payer keeps the spare pennies); totals are shown exactly.
const cents = (dollars: number) => Math.round(dollars * 100);
const money = (c: number) => (c / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

function balance(person: Person) {
  const share = expenses.reduce((sum, { paid, split = [...people] }) => {
    return split.includes(person) ? sum + cents(paid) / split.length : sum;
  }, 0);
  const repaid = repayments.filter((r) => r.from === person).reduce((sum, r) => sum + cents(r.amount), 0);
  // Round down once, after adding up; the tiny offset guards against floating-point error
  return Math.floor(share + 1e-6) - repaid;
}

export default function SettleUpPage() {
  const total = expenses.reduce((sum, e) => sum + cents(e.paid), 0);

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8 p-4">
      <h1 className="font-serif text-3xl font-bold italic">Settle up</h1>

      <section aria-labelledby="paid">
        <h2 id="paid" className="mb-2 text-xl font-semibold">What each activity cost</h2>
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

      <section aria-labelledby="owes">
        <h2 id="owes" className="mb-2 text-xl font-semibold">The Fellas</h2>
        <ul>
          {people.map((person) => (
            <li key={person} className="flex justify-between gap-3 border-b py-2">
              <span className="font-medium">{person}</span>
              {person === payer ? (
                <span className="text-muted-foreground">-</span>
              ) : (
                <span className="font-semibold tabular-nums">{money(balance(person))}</span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
