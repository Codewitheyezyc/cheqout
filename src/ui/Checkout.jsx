import { useState } from "react";
import Button from "./Button";
import Input from "./Input";
import toast from "react-hot-toast";

function Checkout({ cartItems }) {
  const [discount, setDiscount] = useState("");
  const [useDiscount, setUseDiscount] = useState("");
  const subTotal = cartItems
    .map((item) => item.price)
    .reduce((acc, item) => acc + item, 0);

  function handleSubmit(e) {
    e.preventDefault();
    if (subTotal >= 30) {
      setUseDiscount(discount);
      setDiscount("");
    } else {
      toast.error("Total price is lower than $30, add more products");
    }
  }

  return (
    <div className="border border-slate-100/10 rounded-2xl md:px-6 md:py-8 px-3 py-4 md:w-[400px] md:h-[400px] w-[300px] h-[350px]">
      <div className="">
        <p className="text-xl md:text-2xl text-slate-200 -mb-6">Promo code</p>

        <Input
          inputType="button"
          type="text"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          handleSubmit={handleSubmit}
        />
      </div>
      <div className="pt-6">
        <div className="flex items-center justify-between pr-4 text-slate-300/20 mb-3 ">
          <span className="">Subtotal</span>
          <span className="">{subTotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between pr-4 text-slate-300/20 mb-3 ">
          <span className="">Discount</span>
          <span className="">{+useDiscount}</span>
        </div>
        <div className="flex items-center justify-between pr-4 text-amber-600 mb-6 font-semibold">
          <span className="">Total</span>
          <span className="">${(subTotal - useDiscount).toFixed(2)}</span>
        </div>
        <button className="bg-[#ff6300] w-full rounded-xl text-slate-200 py-2.5 ">
          Continue to Checkout
        </button>
      </div>
    </div>
  );
}

export default Checkout;
