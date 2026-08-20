export type AdminOrder = {
  id: string;
  customer: string;
  product: string;
  total: number;
  status: "Confirmed" | "Packed" | "Shipped" | "Delivered";
  placedAt: string;
};

export const adminOrders: AdminOrder[] = [
  {
    id: "ORD-20260818-481",
    customer: "Aarav Shah",
    product: "Moss Arc · iPhone 17 Pro",
    total: 1499,
    status: "Confirmed",
    placedAt: "12 min ago",
  },
  {
    id: "ORD-20260818-480",
    customer: "Diya Kapoor",
    product: "Night Garden · iPhone 16",
    total: 1799,
    status: "Packed",
    placedAt: "48 min ago",
  },
  {
    id: "ORD-20260818-479",
    customer: "Kabir Mehta",
    product: "Solar Grid · iPhone 15 Pro",
    total: 1699,
    status: "Shipped",
    placedAt: "2 hr ago",
  },
  {
    id: "ORD-20260818-478",
    customer: "Nisha Rao",
    product: "Clear Form · iPhone 16 Pro",
    total: 1299,
    status: "Delivered",
    placedAt: "3 hr ago",
  },
  {
    id: "ORD-20260818-477",
    customer: "Riya Sen",
    product: "Lilac Wave · iPhone 17",
    total: 1599,
    status: "Delivered",
    placedAt: "5 hr ago",
  },
];

export const weeklyRevenue = [42, 55, 48, 69, 63, 88, 76];
