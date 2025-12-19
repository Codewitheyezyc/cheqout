import { useLoaderData } from "react-router-dom";
import ShopItems from "./ShopItems";
import CartIcon from "../../ui/CartIcon";

function Shop() {
  const shopData = useLoaderData();

  return (
    <section className="pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto ">
        <div className="flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-sm">
          <h1 className="text-slate-100 text-center text-4xl font-semibold py-10">
            PRODUCTS
          </h1>
          <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 items-center  md:gap-x-5 md:gap-y-5 gap-x-3 gap-y-3 px-5">
            {shopData.products.map((data) => (
              <ShopItems key={data.id} shopData={data} />
            ))}
          </div>
        </div>
      </div>
      <CartIcon />
    </section>
  );
}

export default Shop;
