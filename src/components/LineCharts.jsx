import { chartConfig3, chartData3 } from "@/assets/allAssets";
import TitleHeading from "@/components/TitleHeading";
import { CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { LabelList, Line, LineChart } from "recharts";
const LineCharts = () => {
  return (
    <div className="bg-white p-4 md:p-8 dark:bg-dark-1 shadow-col-2 rounded-[16px] flex flex-col gap-8 justify-baseline">
      <TitleHeading title={"Traffic"} linkTitle={"More"} />
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-dark-2 shadow-col-4 rounded-[12px] px-6 py-4">
          <div className="flex justify-between items-center">
            <h3 className="font-medium text-sm leading-5.5 text-col-5 dark:text-white">
              Store Visists
            </h3>
            <p className="font-bold text-sm leading-5.5 text-col-7 dark:text-white">
              + 22%
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-2xl leading-10 text-col-4 dark:text-white">
              8950
            </h2>
          </div>
        </div>
        <div className="bg-white dark:bg-dark-2 shadow-col-4 rounded-[12px] px-6 py-4">
          <div className="flex justify-between items-center">
            <h3 className="font-medium text-sm leading-5.5 text-col-5 dark:text-white">
              Vistors
            </h3>
            <p className="font-bold text-sm leading-5.5 text-col-1 dark:text-white">
              - 24%
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-2xl leading-10 text-col-4 dark:text-white">
              1520
            </h2>
          </div>
        </div>
      </div>
      <div>
        <ChartContainer config={chartConfig3}>
          <LineChart
            accessibilityLayer
            data={chartData3}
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

export default LineCharts;
