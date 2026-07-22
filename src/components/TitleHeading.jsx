import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

const TitleHeading = ({ title, linkTitle, className = "" }) => {
  return (
    <div className={`flex justify-between items-center ${className}`}>
      <h1 className="font-medium text-base md:text-[20px] md:leading-7.5 text-col-4 dark:text-white">
        {title}
      </h1>
      <Link
        to={"#"}
        className="flex items-center gap-2 md:gap-3 font-semibold text-xs md:text-sm text-col-6 dark:text-white"
      >
        <span>{linkTitle}</span>
        <ArrowRight />
      </Link>
    </div>
  );
};

export default TitleHeading;
