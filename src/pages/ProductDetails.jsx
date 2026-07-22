import { assets } from "@/assets/allAssets";
import Header from "@/components/Header";
import LatestOrders from "@/components/LatestOrders";
import ProfileCard from "@/components/ProfileCard";
import Revenue from "@/components/Revenue";
import TopCard from "@/components/TopCard";
import { Calendar, Circle, Folder, ShoppingBag } from "lucide-react";

const ProductDetails = () => {
  return (
    <>
      <Header
        title={
          <span>
            <span className="text-col-1">Products </span> / Basket with handles
          </span>
        }
        type={true}
      />
      <TopCard />
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4">
          <ProfileCard
            img1={assets.product}
            icon1={<Folder size={18} />}
            icon2={<Circle size={18} />}
            icon3={<Calendar size={18} />}
            icon4={<ShoppingBag size={18} />}
            title1={"Analog Table Clock"}
            title2={"General"}
            title3={"In Stock"}
            title4={"9,520"}
            title5={"Colors"}
            title6={"Black, White, Blue, Yellow "}
            title7={"Start Time"}
            title8={"September 30, 2018"}
            title9={"Life Time Sells"}
            title10={"40,02,030"}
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

export default ProductDetails;
