import { NavLink } from "react-router-dom";
import catgories from "../assets/assets";
import Input from "../ui/Input";
import CategoriesCard from "./CategoriesCard";
import { ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className=" min-h-screen pt-20  ">
      <div className="max-w-7xl mx-auto font-semibold px-4 sm:px-6 lg:px-8 text-sm">
        <div className="h-screen flex flex-col items-center justify-center pt-44 pb-10 md:pb-2 ">
          <h1 className=" text-4xl sm:text-5xl lg:text-7xl text-white pb-6 text-center">
            <span className="block pb-4">Checkout your purchased.</span>
            <span className="block">
              Goods with{" "}
              <span className=" font-semibold text-[#e65900] italic ">
                cheqout.
              </span>
            </span>
          </h1>
          <p className="text-slate-300/25 text-[15px] sm:text-lg text-center">
            Cheqout is your trusted eCormmerce platform that allows you buy
            products by and checkout easily.
          </p>
          <Input />
          <div className="grid md:grid-cols-4 md:grid-rows-1 grid-cols-2 grid-rows-2   items-center  md:gap-x-6 gap-x-3 gap-y-5">
            {catgories.map((category) => (
              <CategoriesCard
                key={category.id}
                image={category.image}
                text={category.text}
              />
            ))}
          </div>
          <NavLink
            to="/shop"
            className="text-[#ff6300] font-bold flex items-center justify-center space-x-3 mt-4 md:mt-8"
          >
            <span>Shop Now</span>
            <span>
              <ArrowRight />
            </span>
          </NavLink>
        </div>
      </div>
    </section>
  );
}
export default Hero;
