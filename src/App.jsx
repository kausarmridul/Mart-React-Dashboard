import { BrowserRouter, Route, Routes } from "react-router";
import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/Dashboard";
import SalesAnalytics from "./pages/SalesAnalytics";
import CustomerDetails from "./pages/CustomerDetails";
import ProductDetails from "./pages/ProductDetails";
import CreateCampaign from "./pages/CreateCampaign";
import ContentLayout from "./layout/ContentLayout";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route element={<ContentLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="/sales-analytics" element={<SalesAnalytics />} />
            <Route path="/customer-details" element={<CustomerDetails />} />
            <Route path="/product-details" element={<ProductDetails />} />
            <Route path="/create-campaign" element={<CreateCampaign />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
