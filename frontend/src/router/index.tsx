import { createBrowserRouter } from "react-router-dom";

import LandingPage from "../pages/landing";
import DashboardPage from "../pages/dashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/dashboard",
    element: <DashboardPage />,
  },
]);

export default router;