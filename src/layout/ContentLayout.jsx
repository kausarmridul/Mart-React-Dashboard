import Footer from "@/components/Footer";
import { Outlet } from "react-router";

const ContentLayout = () => {
  return (
    <div className="lg:pl-48 py-10 lg:pr-8 px-4 md:px-8 flex flex-col gap-6">
      <Outlet />
      <Footer />
    </div>
  );
};

export default ContentLayout;
