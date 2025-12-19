import CartLists from "./CartLists";
import { cart, deleteAll } from "./cartSlice.js";
import { useSelector, useDispatch } from "react-redux";
import { Trash } from "lucide-react";
import Checkout from "../../ui/Checkout.jsx";

function Cart() {
  const cartItems = useSelector(cart);
  const dispatch = useDispatch();

  return (
    <section className="mb-8">
      <div className="px-3 max-w-7xl mx-auto mt-40 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-7 ">
        <div className="border border-slate-100/10 rounded-2xl md:px-6 md:py-8 px-3 py-4">
          <div className=" flex justify-between items-center mb-4 ">
            <div className="flex justify-center items-center gap-2">
              <h1 className="text-slate-100 font-semibold text-xl md:text-3xl ">
                Cart
              </h1>
              <p className="text-slate-100/20 text-sm md:text-lg">
                ({cartItems.length || 0}{" "}
                {cartItems.length > 1 ? "products" : "product"})
              </p>
            </div>
            {cartItems.length >= 1 ? (
              <button
                className="text-red-500 flex items-center justify-center gap-2 cursor-pointer"
                onClick={() => dispatch(deleteAll())}
              >
                <Trash className="md:w-6 md:h-6 w-4.5 h-4.5" />
                <span className="text-sm">Clear cart</span>
              </button>
            ) : null}
          </div>
          <CartLists />
        </div>
        {cartItems.length && <Checkout cartItems={cartItems} />}
      </div>
    </section>
  );
}

export default Cart;
