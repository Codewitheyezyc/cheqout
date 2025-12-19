import { useDispatch } from "react-redux";
import Hero from "../components/Hero";
import PopularProductsCards from "../components/PopularProductsCards";
import { useEffect } from "react";
import { fetchFail, fetchStart, fetchSuccess } from "../productsSlice";
import { getCheqoutData } from "../services/getCheqoutData";
import CartIcon from "../ui/CartIcon";

function Home() {
  const dispatch = useDispatch();

  useEffect(() => {
    async function getData() {
      dispatch(fetchStart());
      try {
        const { products } = await getCheqoutData();
        dispatch(fetchSuccess(products));
      } catch (err) {
        dispatch(fetchFail(`Failed to load Products: ${err}`));
      }
    }
    getData();
  }, [dispatch]);

  return (
    <section className="relative ">
      <Hero />
      <PopularProductsCards />
      <CartIcon />
    </section>
  );
}

export default Home;
