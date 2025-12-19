import { useSelector } from "react-redux";
import Loading from "./Loading";
import Error from "./Error";
import EightProducts from "./EightProducts";

function PopularProductsCards() {
  const { products, loading, error } = useSelector((state) => state.products);

  if (loading) return <Loading />;
  const eightProducts = products[0]?.slice(0, 8);

  if (error) return <Error />;
  return (
    <section className="">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center flex-col justify-center pt-20">
          <h2 className="text-slate-100 font-bold uppercase text-xl text-center mb-10">
            Popular Products
          </h2>
          <div
            className="grid md:grid-cols-4 md:grid-rows-2
          sm:grid-cols-3
          sm:grid-rows-3 grid-cols-2 grid-rows-4   items-center  md:gap-x-5 md:gap-y-5 gap-x-3 gap-y-3 px-5 mb-20"
          >
            {eightProducts?.map((product) => (
              <EightProducts key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default PopularProductsCards;
