import { Minus, Plus, Trash } from "lucide-react";
import { useDispatch } from "react-redux";
import { decreaseQuantity, deleteCart, increaseQuantity } from "./cartSlice";

function CartList({ cart }) {
  const dispatch = useDispatch();
  return (
    <div className="flex items-center justify-between border rounded-xl px-2 py-2 md:px-4 md:py-4 border-slate-100/10 ">
      <div className="flex items-center text-white gap-4">
        <div className="">
          <img
            src={cart.images?.[0]}
            className="w-[50px] h-[50px] md:w-[100px] md:h-[100px] p-2 bg-white rounded-2xl"
            alt=""
          />
        </div>
        <div className="hidden md:flex md:flex-col">
          <p className="font-semibold text-sm md:text-xl truncate max-w-40">
            {cart.title}
          </p>
          <p className="text-sm md:text-lg text-slate-200/25">
            Brand: {cart.brand}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-5 rounded-full  py-1 px-5 text-lg font-medium">
        <button className="p-2 cursor-pointer bg-slate-200 rounded-full">
          <Minus
            className="w-2.5 h-2.5 md:w-5 md:h-5"
            onClick={() => dispatch(decreaseQuantity(cart.id))}
          />
        </button>
        <span className="text-slate-200 text-sm">{cart.quantity}</span>
        <button className="p-2 cursor-pointer bg-slate-200 rounded-full">
          <Plus
            className="w-2.5 h-2.5 md:w-5 md:h-5"
            onClick={() => dispatch(increaseQuantity(cart.id))}
          />
        </button>
      </div>
      <p className=" text-sm md:text-xl font-semibold text-slate-200">
        ${cart.price * cart.quantity}
      </p>
      <Trash
        className="text-red-500 w-4.5 h4.5 md:w-6 md:h-6"
        onClick={() => dispatch(deleteCart(cart.id))}
      />
    </div>
  );
}

export default CartList;
