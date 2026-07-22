import { dashboardForcast } from "@/assets/allAssets";
import TitleHeading from "@/components/TitleHeading";
import SmallCard from "./SmallCard";
const SalesForcast = () => {
  return (
    <div className="bg-white p-4 md:p-8 dark:bg-dark-1 shadow-col-2 rounded-[16px] flex flex-col gap-8">
      <TitleHeading title={"Sales forecast"} linkTitle={"More"} />
      <div className="grid md:grid-cols-2 gap-8">
        {dashboardForcast.map((item) => (
          <SmallCard
            key={item.id}
            title={item.title}
            img={item.img}
            imgTitle={item.title}
            number={item.number}
            className="dark:bg-dark-2 p-6"
          />
        ))}
      </div>
    </div>
  );
};

export default SalesForcast;
