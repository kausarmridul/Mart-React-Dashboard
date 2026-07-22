import { Link, NavLink } from "react-router";
import { ChartColumn, Gift, House, ShoppingBasket, User } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useDispatch, useSelector } from "react-redux";
import { showNavDiv } from "@/features/prefSlice";

const navLink = [
  {
    id: 1,
    url: "/",
    icon: <House className="w-4 md:w-10" />,
  },
  {
    id: 2,
    url: "/sales-analytics",
    icon: <ChartColumn className="w-4 md:w-10" />,
  },
  {
    id: 3,
    url: "/customer-details",
    icon: <User className="w-4 md:w-10" />,
  },
  {
    id: 4,
    url: "/product-details",
    icon: <ShoppingBasket className="w-4 md:w-10" />,
  },
  {
    id: 5,
    url: "/create-campaign",
    icon: <Gift className="w-4 md:w-10" />,
  },
];

const Sidebar = () => {
  const dispatch = useDispatch();
  const { showNav } = useSelector((state) => state.preference);
  return (
    <div
      className={`h-screen fixed overflow-y-auto w-15 md:w-36 bg-col-1 flex justify-between z-50 flex-col items-center py-9.5 gap-10 transition-all duration-300 md:left-0 dark:bg-dark-1 ${showNav === "open" ? "translate-x-0" : "translate-x-[-200%] lg:translate-x-0"}`}
    >
      <div>
        <Link
          className="font-black text-lg md:text-[28px] leading-9 text-white"
          to={"/"}
          onClick={() => dispatch(showNavDiv())}
        >
          mart
        </Link>
      </div>
      <ul className="space-y-7">
        {navLink.map((link) => (
          <li key={link.id}>
            <NavLink
              to={link.url}
              className={({ isActive }) =>
                `md:w-13 md:h-13 w-8 h-8 rounded-lg md:rounded-[8px] flex items-center justify-center ${isActive ? "bg-white shadow-col-1 text-col-1" : "bg-col-2 text-white"}`
              }
              onClick={() => dispatch(showNavDiv())}
            >
              {link.icon}
            </NavLink>
          </li>
        ))}
      </ul>
      <div>
        <ThemeToggle />
      </div>
    </div>
  );
};

export default Sidebar;
