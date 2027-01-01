export type WorkspaceLocation = {
  id: string;
  name: string;
  address: string;
  occupiedSeats: number;
  totalSeats: 6;
  rooms: number;
  status: "Operational" | "Attention";
};

export type Booking = {
  id: string;
  customer: string;
  resource: string;
  location: string;
  date: string;
  time: string;
  amount: number;
  taxableAmount?: number;
  gstAmount?: number;
  depositAmount?: number;
  status: "Confirmed" | "Awaiting payment" | "Pending approval" | "Checked in" | "Cancelled";
  startsAt?: string;
  endsAt?: string;
};

export type ResourceBlock = { id:string; location:string; resource:string; start:string; end:string; reason:string };

export type DashboardSnapshot = {
  locations: WorkspaceLocation[];
  bookings: Booking[];
  monthlyRevenue: number;
  occupancy: number;
  openRequests: number;
};