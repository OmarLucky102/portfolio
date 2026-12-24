/**
 * The Tour Booking API, small enough to run in the page.
 * Tours, routes, rules and messages are copied from github.com/OmarLucky102/tour-booking-app.
 */
type Tour = { name: string; difficulty: "easy" | "medium" | "difficult"; ratingsAverage: number; ratingsQuantity: number; price: number };

const tours: Tour[] = [
  { name: "The Sea Explorer", difficulty: "medium", ratingsAverage: 4.8, ratingsQuantity: 6, price: 497 },
  { name: "The Forest Hiker", difficulty: "easy", ratingsAverage: 5, ratingsQuantity: 9, price: 397 },
  { name: "The Snow Adventurer", difficulty: "difficult", ratingsAverage: 4.5, ratingsQuantity: 6, price: 997 },
  { name: "The Park Camper", difficulty: "medium", ratingsAverage: 4.7, ratingsQuantity: 7, price: 1497 },
  { name: "The City Wanderer", difficulty: "easy", ratingsAverage: 4.6, ratingsQuantity: 5, price: 1197 },
  { name: "The Sports Lover", difficulty: "difficult", ratingsAverage: 3.9, ratingsQuantity: 7, price: 2997 },
  { name: "The Star Gazer", difficulty: "medium", ratingsAverage: 4.8, ratingsQuantity: 6, price: 2997 },
  { name: "The Northern Lights", difficulty: "easy", ratingsAverage: 4.7, ratingsQuantity: 7, price: 1497 },
  { name: "The Valley Hiker", difficulty: "easy", ratingsAverage: 4.4, ratingsQuantity: 7, price: 1997 },
];

export const roles = ["Nobody", "Guide", "Admin"] as const;
export type Role = (typeof roles)[number];
export type Reply = { code: number; body: string };

const list = (items: object[]) =>
  `{\n  "status": "success",\n  "result": ${items.length},\n  "data": [\n${items.map((t) => `    ${line(t)}`).join(",\n")}\n  ]\n}`;
const line = (item: object) =>
  `{ ${Object.entries(item).map(([k, v]) => `"${k}": ${JSON.stringify(v)}`).join(", ")} }`;
const fail = (code: number, message: string): Reply => ({ code, body: `{\n  "status": "fail",\n  "message": "${message}"\n}` });

const average = (n: number[]) => Math.round((n.reduce((a, b) => a + b, 0) / n.length) * 100) / 100;

export const requests: { name: string; method: "GET" | "DELETE"; path: string; run: (role: Role) => Reply }[] = [
  {
    name: "Top five",
    method: "GET",
    path: "/api/v1/tours/top-5-cheap",
    run: () => ({
      code: 200,
      body: list(
        [...tours]
          .sort((a, b) => b.ratingsAverage - a.ratingsAverage || a.price - b.price)
          .slice(0, 5)
          .map(({ name, price, ratingsAverage }) => ({ name, price, ratingsAverage })),
      ),
    }),
  },
  {
    name: "Easy tours",
    method: "GET",
    path: "/api/v1/tours?difficulty=easy&sort=price",
    run: () => ({
      code: 200,
      body: list(
        tours
          .filter((t) => t.difficulty === "easy")
          .sort((a, b) => a.price - b.price)
          .map(({ name, difficulty, price }) => ({ name, difficulty, price })),
      ),
    }),
  },
  {
    name: "Price stats",
    method: "GET",
    path: "/api/v1/tours/tour-status",
    run: () => {
      const rated = tours.filter((t) => t.ratingsAverage >= 4.5);
      const groups = [...new Set(rated.map((t) => t.difficulty))].map((d) => {
        const own = rated.filter((t) => t.difficulty === d);
        return { _id: d.toUpperCase(), numTours: own.length, avgPrice: average(own.map((t) => t.price)) };
      });
      return { code: 200, body: list(groups.sort((a, b) => a.avgPrice - b.avgPrice)).replace(/ {2}"result".*\n/, "") };
    },
  },
  {
    name: "Delete a tour",
    method: "DELETE",
    path: "/api/v1/tours/5c88fa8cf4afda39709c2966",
    run: (role) =>
      role === "Nobody"
        ? fail(401, "You are not logged in! Please log in to get access.")
        : role === "Guide"
          ? fail(403, "You do not have permission to perform this action")
          : { code: 204, body: "Deleted. A 204 reply has no body." },
  },
];
