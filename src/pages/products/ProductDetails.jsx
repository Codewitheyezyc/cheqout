import { Minus, Plus } from "lucide-react";

import Button from "../../ui/Button";
import { useLoaderData } from "react-router-dom";
import CustomersReview from "./CustomersReview";

function ProductDetails() {
  const productDetails = useLoaderData();
  console.log(productDetails);

  return (
    <section className="min-h-screen ">
      <div className="max-w-7xl mx-auto">
        <div className="flex mb-20 mt-45 items-center justify-center h-screen px-5">
          <div className="grid md:grid-cols-2 justify-center gap-24">
            <div className="p-6 border border-slate-400/10 rounded-2xl bg-white  ">
              <img
                src={productDetails.images[0]}
                alt="Product Image"
                className=" rounded-2xl object-cover "
              />
            </div>
            <div className=" text-slate-100">
              <p className=" capitalize lg:text-4xl md:text-3xl text-2xl tracking-wider font-semibold ">
                {productDetails.title}
              </p>
              <p className="mt-5 text-sm sm:text-lg font-medium">
                {productDetails.description}
              </p>
              <p className="mt-5 text-lg sm:text-2xl font-semibold tracking-wider text-[#ff6300]">
                Price: ${productDetails.price}
              </p>

              <div className="flex items-center mt-10 gap-3">
                <Button type="primary">Buy Now</Button>
                <Button type="transparent">Add to Cart</Button>
              </div>
              <CustomersReview productDetails={productDetails} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
