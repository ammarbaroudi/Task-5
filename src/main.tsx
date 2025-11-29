import { StrictMode } from "react";

import "bootstrap/dist/css/bootstrap.min.css";

import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Auth from "./pages/Auth";
import Login from "./pages/Login/Login";
import SignUp from "./pages/SignUp/SignUp";
import Root from "./pages/Root/Root";
import ListItems from "./pages/ListItems/ListItems";
import FavoritesPage from "./pages/FavoritesPage/FavoritesPage";
import OrdersPage from "./pages/OrdersPage/OrdersPage";
import AddItem from "./pages/AddItem/AddItem";
import ShowProduct from "./pages/ShowProduct/ShowProduct";
import EditItem from "./pages/EditItem/EditItem";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Auth />,
    children: [
      {
        path: "",
        element: <Login />,
      },
      {
        path: "signup",
        element: <SignUp />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <Root />,
    children: [
      {
        path: "",
        element: <ListItems />,
        loader: async () => {
          let response = await fetch(
            "https://dashboard-i552.onrender.com/api/items",
            {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
            }
          );
          if (response.ok) {
            return await response.json();
          }
          throw new Response("Item Not Found", { status: 404 });
        },
      },

      {
        path: "favorites",
        element: <FavoritesPage />,
      },
      {
        path: "orders",
        element: <OrdersPage />,
      },
      {
        path: "AddItem",
        element: <AddItem />,
      },
      {
  path: "ShowProduct/:id",
  element: <ShowProduct />,
},
      {
  path: "EditItem/:id",
  element: <EditItem />,
},


    ],
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={routes}
    />

  </StrictMode>
);
