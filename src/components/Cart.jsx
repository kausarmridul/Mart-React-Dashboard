import { Info } from "lucide-react";
import { Link } from "react-router";

const Cart = () => {
  return (
    <div className="lg:col-span-3 bg-white rounded-[16px] p-4 md:p-8 dark:bg-dark-1 flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-base md:text-[20px] md:leading-7.5 text-col-4 dark:text-white">
          Cart
        </h3>
        <Link to={"#"}>
          <Info />
        </Link>
      </div>
      <div className="w-40 h-40 dark:bg-dark-2 rounded-full shadow-col-1 flex justify-center items-center mx-auto">
        <div className="w-30 h-30 rounded-full flex justify-center items-center mx-auto dark:bg-dark-1 shadow-col-1">
          <h3 className="font-semibold text-2xl leading-10 text-col-4 text-center dark:text-white">
            38%
          </h3>
        </div>
      </div>
      <div>
        <ul className="grid gap-2">
          <li className="flex justify-between items-center">
            <h3 className="font-normal text-sm leading-5.5 text-col-4 dark:text-white">
              Adandoned Cart
            </h3>
            <p className="font-normal text-sm leading-5.5 text-col-4 dark:text-white text-right">
              720
            </p>
          </li>
          <li className="flex justify-between items-center">
            <h3 className="font-normal text-sm leading-5.5 text-col-4 dark:text-white">
              Adandoned Revenue
            </h3>
            <p className="font-normal text-sm leading-5.5 text-col-4 dark:text-white text-right">
              $5,900
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Cart;
