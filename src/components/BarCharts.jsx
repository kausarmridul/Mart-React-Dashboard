import TitleHeading from "@/components/TitleHeading";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { chartConfig1, chartData1 } from "@/assets/allAssets";
const BarCharts = () => {
  return (
    <div className="lg:col-span-9 bg-white dark:bg-dark-1 rounded-[16px] p-4 md:p-8 shadow-col-2 grid gap-8">
      <TitleHeading title={"Dashboard"} linkTitle={"Advanced Report"} />
      <div>
        <ChartContainer config={chartConfig1}>
          <BarChart accessibilityLayer data={chartData1}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
      </div>
    </div>
  );
};

export default BarCharts;
