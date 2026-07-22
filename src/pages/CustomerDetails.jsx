import { assets } from "@/assets/allAssets";
import Header from "@/components/Header";
import LatestOrders from "@/components/LatestOrders";
import ProfileCard from "@/components/ProfileCard";
import Revenue from "@/components/Revenue";
import TopCard from "@/components/TopCard";
import { Calendar, Folder, MapPin } from "lucide-react";

const CustomerDetails = () => {
  return (
    <>
      <Header
        title={
          <span>
            <span className="text-col-1">Customer</span> / Connie Robertson
          </span>
        }
        type={true}
      />
      <TopCard />
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4">
          <ProfileCard
            img1={assets.user}
            icon1={<Folder size={18} />}
            icon2={<MapPin size={18} />}
            icon3={<Calendar size={18} />}
            icon4={<Calendar size={18} />}
            title1={"Connie Robertson"}
            title2={"victoriasimmmons@2020.com"}
            title3={"Group"}
            title4={"9,520"}
            title5={"Location"}
            title6={"Undefined, Minnesota 40 United States."}
            title7={"First Order"}
            title8={"September 30, 2019 1:49 PM"}
            title9={"Latest Orders"}
            title10={"February 14, 2020 7:52 AM"}
          />
        </div>
        <div className="lg:col-span-8">
          <Revenue title={"Revenue"} />
        </div>
      </div>
      <LatestOrders />
    </>
  );
};

export default CustomerDetails;
