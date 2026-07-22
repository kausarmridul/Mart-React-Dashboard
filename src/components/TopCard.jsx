import { dashboardToCard } from "@/assets/allAssets";
import SmallCard from "./SmallCard";

const TopCard = () => {
  return (
    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
      {dashboardToCard.map((item) => (
        <SmallCard
          key={item.id}
          title={item.title}
          img={item.img}
          imgTitle={item.title}
          number={item.number}
          className="p-4 md:py-5.5 md:px-8"
        />
      ))}
    </div>
  );
};

export default TopCard;
