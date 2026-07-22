import { chartConfig2, chartData2 } from "@/assets/allAssets";
import TitleHeading from "@/components/TitleHeading";
import { Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const PieCharts = () => {
  return (
    <div className="bg-white p-4 md:p-8 dark:bg-dark-1 shadow-col-3 rounded-[16px] flex flex-col gap-8">
      <TitleHeading title={"Revenue by device"} linkTitle={"More"} />
      <div className="flex items-center h-full">
        <ChartContainer
          config={chartConfig2}
          className="mx-auto aspect-square max-h-62.5 px-0 w-full"
        >
          <PieChart>
            <ChartTooltip
              content={<ChartTooltipContent nameKey="visitors" hideLabel />}
            />
            <Pie
              data={chartData2}
              dataKey="visitors"
              labelLine={false}
              label={({ payload, ...props }) => {
                return (
                  <text
                    cx={props.cx}
                    cy={props.cy}
                    x={props.x}
                    y={props.y}
                    textAnchor={props.textAnchor}
                    dominantBaseline={props.dominantBaseline}
                    fill="var(--foreground)"
                  >
                    {payload.visitors}
                  </text>
                );
              }}
              nameKey="browser"
            />
          </PieChart>
        </ChartContainer>
      </div>
    </div>
  );
};

export default PieCharts;
