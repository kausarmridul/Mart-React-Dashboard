import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { CartesianGrid, LabelList, Line, LineChart, XAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { chartConfig4, chartData4 } from "@/assets/allAssets";
const Revenue = ({ title }) => {
  return (
    <div className="bg-white p-4 md:p-8 dark:bg-dark-1 shadow-col-2 rounded-[16px] flex flex-col justify-between gap-8 h-full">
      <div className="flex items-center justify-between">
        <h3 className="font-normal text-sm leading-5.5 text-col-4 dark:text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-col-1 animate-pulse" />
          {title}
        </h3>
        <Link
          to={"#"}
          className="flex items-center gap-2 md:gap-3 font-semibold text-xs md:text-sm text-col-6 dark:text-white"
        >
          <span>View Details</span>
          <ArrowRight />
        </Link>
      </div>
      <div>
        <ChartContainer config={chartConfig4}>
          <LineChart
            accessibilityLayer
            data={chartData4}
            margin={{
              top: 20,
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Line
              dataKey="desktop"
              type="natural"
              stroke="var(--color-desktop)"
              strokeWidth={2}
              dot={{
                fill: "var(--color-desktop)",
              }}
              activeDot={{
                r: 6,
              }}
            >
              <LabelList
                position="top"
                offset={12}
                className="fill-foreground"
                fontSize={12}
              />
            </Line>
          </LineChart>
        </ChartContainer>
      </div>
    </div>
  );
};

export default Revenue;
