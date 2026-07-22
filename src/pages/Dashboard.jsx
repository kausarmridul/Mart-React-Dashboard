import Header from "@/components/Header";
import Cart from "./../components/Cart";
import BarCharts from "@/components/BarCharts";
import PieCharts from "@/components/PieCharts";
import LineCharts from "@/components/LineCharts";
import BestSellerTable from "@/components/BestSellerTable";
import SalesForcast from "@/components/SalesForcast";
import LatestOrders from "@/components/LatestOrders";
import TopCard from "@/components/TopCard";

const Dashboard = () => {
  return (
    <>
      <Header title={"Dashboard"} type={true} />
      <TopCard />
      <div className="grid lg:grid-cols-12 gap-8">
        <BarCharts />
        <Cart />
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        <PieCharts />
        <LineCharts />
      </div>
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8">
        <BestSellerTable />
        <SalesForcast />
      </div>
      <div>
        <LatestOrders />
      </div>
    </>
  );
};

export default Dashboard;
