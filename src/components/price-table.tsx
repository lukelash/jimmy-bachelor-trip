import data from "@/lib/prices.json";

const prices: Record<string, Record<string, number | null>> = data.prices;

// The cost is always split six ways
const people = 6;

const day =(date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });

const dollars = (amount: number) => `$${Math.round(amount).toLocaleString("en-US")}`;

export function PriceTable({ link }: { link: string }) {
  const listing = prices[link.match(/rooms\/(\d+)/)?.[1] ?? ""] ?? {};

  return (
    <table className="w-full text-sm tabular-nums">
      <caption className="caption-bottom pt-2 text-left text-xs text-muted-foreground">
        Friday to Sunday, {data.guests} guests. Checked{" "}
        {day(data.checked, { month: "short", day: "numeric", year: "numeric" })}; prices can change.
      </caption>
      <thead>
        <tr className="border-b text-muted-foreground">
          <th className="py-1 text-left font-medium">Weekend</th>
          <th className="py-1 text-right font-medium">Total for the weekend</th>
          <th className="py-1 text-right font-medium">Per person for the weekend</th>
        </tr>
      </thead>
      <tbody>
        {data.weekends.map(([checkIn, checkOut]) => {
          const total = listing[checkIn];
          return (
            <tr key={checkIn} className="border-b">
              <td className="py-1">
                {day(checkIn, { month: "short", day: "numeric" })}–{day(checkOut, { day: "numeric" })}
              </td>
              {typeof total === "number" ? (
                <>
                  <td className="py-1 text-right">{dollars(total)}</td>
                  <td className="py-1 text-right font-semibold">{dollars(total / people)}</td>
                </>
              ) : (
                <td colSpan={2} className="py-1 text-right text-muted-foreground">
                  {total === null ? "Unavailable" : "Not checked"}
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
