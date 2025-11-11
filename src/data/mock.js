

// Revenue
export const revenueData = {
  title: "Revenue",
  total: "IDR 7.852.000",
  change: {
    percent: "+2.1%",
    label: "vs last week",
    direction: "up",
  },
  period: "Sales from 1–12 Dec, 2020",
  chart: {
    labels: ["01","02","03","04","05","06","07","08","09","10","11","12"],
    datasets: [
      {
        label: "Last 6 days",
        data: [50,70,55,75,60,80,65,70,60,75,80,85],
        backgroundColor: "rgba(99,102,241,0.9)"
      },
      {
        label: "Last week",
        data: [45,60,50,65,55,70,60,65,55,70,75,80],
        backgroundColor: "rgba(226,232,240,0.9)"
      },
    ],
  },
};

// Order Time
export const orderTimeData = {
  title: "Order Time",
  period: "From 1–6 Dec, 2020",
  totalOrders: 1890,
  segments: [
    { label: "Afternoon", value: 40, color: "#6366f1" },
    { label: "Evening", value: 32, color: "#7c3aed" },
    { label: "Morning", value: 28, color: "#60a5fa" },
  ],
};

// Rating
export const ratingData = {
  title: "Your Rating",
  description: "Lorem ipsum dolor sit amet, consectetur",
  ratings: [
    { category: "Hygiene", percent: 85, color: "#818cf8" },
    { category: "Food Taste", percent: 85, color: "#f59e0b" },
    { category: "Packaging", percent: 92, color: "#06b6d4" },
  ],
};

// Most Ordered Food
export const mostOrderedFood = {
  title: "Most Ordered Food",
  description: "Adipiscing elit, sed do eiusmod tempor",
  items: [
    {
      id: 1,
      name: "Fresh Salad Bowl",
      price: "IDR 45.000",
      image: "/images/salad.jpg",
    },
    {
      id: 2,
      name: "Chicken Noodles",
      price: "IDR 75.000",
      image: "/images/noodles.jpg",
    },
    {
      id: 3,
      name: "Smoothie Fruits",
      price: "IDR 45.000",
      image: "/images/smoothie.jpg",
    },
    {
      id: 4,
      name: "Hot Chicken Wings",
      price: "IDR 45.000",
      image: "/images/wings.jpg",
    },
  ],
};


// Orders Summary
export const ordersSummary = {
  title: "Order",
  total: 2568,
  change: {
    percent: "-2.1%",
    label: "vs last week",
    direction: "down",
  },
  period: "Sales from 1–6 Dec, 2020",
  chart: {
    labels: ["01","02","03","04","05","06"],
    datasets: [
      {
        label: "Last 6 days",
        data: [50,40,60,45,70,90],
        borderColor: "rgba(99,102,241,1)",
        tension: 0.4,
      },
      {
        label: "Last week",
        data: [55,45,55,50,60,80],
        borderColor: "rgba(203,213,225,1)",
        tension: 0.4,
      },
    ],
  },
};
