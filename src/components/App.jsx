import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "../ui/AppLayout";
import Home from "../pages/Home";
import Shop from "../pages/shopPage/Shop";
import Cart from "../pages/cart/Cart";
import Checkout from "../pages/Checkout";
import { loader as shopLoader } from "../pages/shopPage/shopLoader";
import ProductDetails from "../pages/products/ProductDetails";
import { loader as productDeatilsLoader } from "../pages/products/productsDetailsLoader";
import Error from "./Error";

function App() {
  const router = createBrowserRouter([
    {
      element: <AppLayout />,
      errorElement: <Error />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "shop",
          element: <Shop />,
          loader: shopLoader,
          errorElement: <Error />,
        },
        {
          path: "shop/:id",
          element: <ProductDetails />,
          loader: productDeatilsLoader,
          errorElement: <Error />,
        },
        {
          path: "cart",
          element: <Cart />,
          errorElement: <Error />,
        },
        {
          path: "checkout",
          element: <Checkout />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
