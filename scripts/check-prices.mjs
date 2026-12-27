// Reads each listing's price for the weekends below and saves them for the lodging page.
// Run with `npm run prices`. Needs Microsoft Edge.
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright-core";

const guests = 6;
// Friday check-in, Sunday check-out
const weekends = [
  ["2027-03-05", "2027-03-07"],
  ["2027-03-12", "2027-03-14"],
  ["2027-03-19", "2027-03-21"],
  ["2027-03-26", "2027-03-28"],
];

const listings = readFileSync(new URL("../src/lib/lodging.ts", import.meta.url), "utf8");
const ids = [...new Set([...listings.matchAll(/airbnb\.com\/rooms\/(\d+)/g)].map((m) => m[1]))];

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: "en-US" });
const prices = {};
let unread = 0;

for (const id of ids) {
  prices[id] = {};
  for (const [checkIn, checkOut] of weekends) {
    let text = "";
    try {
      await page.goto(
        `https://www.airbnb.com/rooms/${id}?check_in=${checkIn}&check_out=${checkOut}&adults=${guests}`,
        { waitUntil: "domcontentloaded", timeout: 60000 },
      );
      const box = page.locator('[data-section-id="BOOK_IT_SIDEBAR"]').first();
      await box.filter({ hasText: /for 2 nights|not available/ }).waitFor({ timeout: 30000 });
      text = (await box.innerText()).replace(/\s+/g, " ");
    } catch {
      // Left as unread below
    }
    const price = text.match(/\$([\d,]+) for 2 nights/);
    // A number is the total, null means unavailable, and a missing entry means it could not be read
    if (/dates are not available/.test(text)) prices[id][checkIn] = null;
    else if (price) prices[id][checkIn] = Number(price[1].replaceAll(",", ""));
    else unread++;
    const result = prices[id][checkIn];
    console.log(id, checkIn, result === undefined ? "could not read" : (result ?? "unavailable"));
  }
}
await browser.close();

// Keep the old file if Airbnb blocked the check or changed its page
if (unread > (ids.length * weekends.length) / 2) {
  console.error("Most prices could not be read, so nothing was saved.");
  process.exit(1);
}
const checked = new Date().toLocaleDateString("en-CA");
writeFileSync(
  new URL("../src/lib/prices.json", import.meta.url),
  JSON.stringify({ checked, guests, weekends, prices }, null, 2) + "\n",
);
console.log(`Saved. ${unread} could not be read.`);
