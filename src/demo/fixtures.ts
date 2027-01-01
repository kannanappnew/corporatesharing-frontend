import type { DashboardSnapshot } from "./types";

export const dashboardSnapshot: DashboardSnapshot = {
  locations: [
    { id: "loc-01", name: "Corporate Sharing · Downtown", address: "Mavoor Road, Kozhikode", occupiedSeats: 4, totalSeats: 6, rooms: 1, status: "Operational" },
    { id: "loc-02", name: "Corporate Sharing · Riverside", address: "Mini Bypass, Kozhikode", occupiedSeats: 5, totalSeats: 6, rooms: 1, status: "Operational" }
  ],
  bookings: [
    { id: "CS-2048", customer: "Aarav Menon", resource: "Focus seat · S04", location: "Downtown", date: "Today", time: "09:00 – 13:00", amount: 650, status: "Checked in" },
    { id: "CS-2049", customer: "Northstar Studio", resource: "Meeting room", location: "Riverside", date: "Today", time: "11:30 – 13:30", amount: 1200, status: "Confirmed" },
    { id: "CS-2050", customer: "Mira Thomas", resource: "Flex membership", location: "Downtown", date: "Today", time: "All day", amount: 450, status: "Awaiting payment" },
    { id: "CS-2051", customer: "Nikhil Das", resource: "Focus seat · S02", location: "Riverside", date: "Tomorrow", time: "10:00 – 18:00", amount: 900, status: "Confirmed" }
  ],
  monthlyRevenue: 284650,
  occupancy: 75,
  openRequests: 7
};