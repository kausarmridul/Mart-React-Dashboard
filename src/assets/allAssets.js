const chart_1 = "/chart_1.png";
const chart_2 = "/chart_2.png";
const chart_3 = "/chart_3.png";
const chart_4 = "/chart_4.png";
const chart_5 = "/chart_5.png";
const chart_6 = "/chart_6.png";
const chart_7 = "/chart_7.png";
const chart_8 = "/chart_8.png";
const product = "/product.png";
const user = "/user.png";

export const assets = {
  chart_1,
  chart_2,
  chart_3,
  chart_4,
  chart_5,
  chart_6,
  chart_7,
  chart_8,
  product,
  user,
};

export const dashboardToCard = [
  {
    id: 1,
    img: chart_1,
    title: "Revenue",
    number: 7825,
  },
  {
    id: 2,
    img: chart_2,
    title: "Orders",
    number: 920,
  },
  {
    id: 3,
    img: chart_3,
    title: "Visitors",
    number: "15.5K",
  },
  {
    id: 4,
    img: chart_4,
    title: "Conversion",
    number: "28%",
  },
];

export const dashboardForcast = [
  {
    id: 1,
    img: chart_5,
    title: "Revenue",
    number: "+24.2%",
  },
  {
    id: 2,
    img: chart_6,
    title: "Net Profit",
    number: "-2.5%",
  },
  {
    id: 3,
    img: chart_7,
    title: "Orders",
    number: "+32.8%",
  },
  {
    id: 4,
    img: chart_8,
    title: "Visitors",
    number: "+60%",
  },
];

export const chartData1 = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];
export const chartConfig1 = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
};
export const chartData2 = [
  { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
  { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
  { browser: "other", visitors: 90, fill: "var(--color-other)" },
];
export const chartConfig2 = {
  visitors: {
    label: "Visitors",
  },
  chrome: {
    label: "Chrome",
    color: "var(--chart-1)",
  },
  safari: {
    label: "Safari",
    color: "var(--chart-2)",
  },
  firefox: {
    label: "Firefox",
    color: "var(--chart-3)",
  },
  edge: {
    label: "Edge",
    color: "var(--chart-4)",
  },
  other: {
    label: "Other",
    color: "var(--chart-5)",
  },
};
export const chartData3 = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];
export const chartConfig3 = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
};

export const chartData4 = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];
export const chartConfig4 = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
};
