import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const pages = [
  { href: "/itinerary", title: "Itinerary", description: "The plan and the venues on a map." },
  { href: "/questions", title: "Questions", description: "How well do you know the couple?" },
];

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-8 p-6">
      <h1 className="text-center text-4xl font-bold">Jimmy&apos;s Bachelor Trip</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {pages.map((page) => (
          <Link key={page.href} href={page.href}>
            <Card className="h-full transition-colors hover:bg-muted">
              <CardHeader>
                <CardTitle>{page.title}</CardTitle>
                <CardDescription>{page.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
