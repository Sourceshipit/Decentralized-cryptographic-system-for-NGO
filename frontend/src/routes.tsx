import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { BlockchainRecords } from "./pages/BlockchainRecords";
import { AddDonation } from "./pages/AddDonation";
import { VerifyDonation } from "./pages/VerifyDonation";
import { NotFound } from "./pages/NotFound";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <Layout />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/blockchain",
        element: <BlockchainRecords />,
      },
      {
        path: "/add-donation",
        element: <AddDonation />,
      },
      {
        path: "/verify",
        element: <VerifyDonation />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);