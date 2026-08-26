import cors from "cors";
import express from "express";
import type { PricingPlan, PublicClass, User } from "@gym/types";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      process.env.WEBSITE_ORIGIN,
      process.env.WEBAPP_ORIGIN,
    ].filter(Boolean) as string[],
    credentials: true,
  }),
);
app.use(express.json());

const demoUsers: User[] = [
  {
    id: "1",
    name: "Maya Member",
    email: "member@gym.local",
    role: "member",
  },
  {
    id: "2",
    name: "Tashi Trainer",
    email: "trainer@gym.local",
    role: "trainer",
  },
  {
    id: "3",
    name: "Admin Subash",
    email: "admin@gym.local",
    role: "admin",
  },
];

const classes: PublicClass[] = [
  {
    id: "c1",
    name: "Strength Floor",
    description: "Modern equipment, free weights, benches, and Smith machine work.",
    schedule: "Open gym hours",
  },
  {
    id: "c2",
    name: "Zumba Fitness",
    description: "Dance your way to a fitter, happier you.",
    schedule: "Group sessions — ask front desk",
  },
];

const plans: PricingPlan[] = [
  {
    id: "p1",
    name: "1 Month",
    priceMonthly: 2000,
    features: ["Gym floor access", "Modern equipment", "Friendly environment"],
  },
  {
    id: "p2",
    name: "3 Months",
    priceMonthly: 5000,
    features: ["Everything in 1 Month", "Expert trainers", "Zumba access"],
  },
  {
    id: "p3",
    name: "6 Months",
    priceMonthly: 9000,
    features: ["Serious progress pricing", "Clean & hygienic floor"],
  },
  {
    id: "p4",
    name: "12 Months",
    priceMonthly: 17000,
    features: ["Best value", "Full year transform"],
  },
];

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/public/classes", (_req, res) => {
  res.json(classes);
});

app.get("/public/pricing", (_req, res) => {
  res.json(plans);
});

app.post("/auth/login", (req, res) => {
  const email = String(req.body?.email ?? "").toLowerCase().trim();
  const user = demoUsers.find((u) => u.email === email);

  if (!user) {
    res.status(401).json({ error: "Unknown email. Try member@gym.local" });
    return;
  }

  res.json({ user });
});

app.get("/me", (req, res) => {
  const email = String(req.headers["x-user-email"] ?? "").toLowerCase();
  const user = demoUsers.find((u) => u.email === email);

  if (!user) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  res.json({ user });
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
