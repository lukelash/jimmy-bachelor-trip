import type { Metadata } from "next";
import { Check, ExternalLink, House } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PhotoCarousel } from "@/components/photo-carousel";
import { lodging, options } from "@/lib/lodging";

export const metadata: Metadata = { title: "Lodging | Jimmy's Bachelor Trip" };

export default function LodgingPage() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-6 p-6">
      <h1 className="text-center font-serif text-3xl font-bold italic">Where we&apos;re staying</h1>
      <Card className="pt-0">
        <div className="flex aspect-video items-center justify-center border-b bg-muted text-muted-foreground">
          <House aria-hidden className="size-20" />
        </div>
        <CardHeader>
          {!lodging.link && <Badge variant="secondary">Not booked yet</Badge>}
          <CardTitle className="text-2xl">{lodging.name}</CardTitle>
          <CardDescription>{lodging.area}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h2 className="mb-2 font-semibold">What we&apos;re looking for</h2>
            <ul className="space-y-1">
              {lodging.wishlist.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check aria-hidden className="size-4" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {lodging.link && (
            <a href={lodging.link} target="_blank" rel="noopener noreferrer" className={buttonVariants()}>
              View on Airbnb
              <ExternalLink aria-hidden />
            </a>
          )}
        </CardContent>
      </Card>
      <h2 className="text-center font-serif text-2xl font-bold italic">Under consideration</h2>
      {options.map((option) => (
        <Card key={option.link} className="pt-0">
          <PhotoCarousel name={option.name} photos={option.photos} />
          <CardHeader>
            <CardTitle className="text-2xl">{option.name}</CardTitle>
            <CardDescription>{option.area} · {option.summary}</CardDescription>
          </CardHeader>
          <CardContent>
            <a href={option.link} target="_blank" rel="noopener noreferrer" className={buttonVariants()}>
              View on Airbnb
              <ExternalLink aria-hidden />
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
