import Header from "@/components/Header";
import LatestOrders from "@/components/LatestOrders";
import Revenue from "@/components/Revenue";
import TopCard from "@/components/TopCard";

const SalesAnalytics = () => {
  return (
    <>
      <Header title={"Orders"} type={false} />
      <TopCard />
      <Revenue title={"Orders Update"} />
      <LatestOrders />
    </>
  );
};

export default SalesAnalytics;
