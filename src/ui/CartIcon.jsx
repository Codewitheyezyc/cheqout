import { ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import { cart } from "../pages/cart/cartSlice";
import { Link } from "react-router-dom";

function CartIcon() {
  const cartItem = useSelector(cart);
  return (
    <div className="fixed bottom-8 flex items-center  right-8 lg:right-20 lg:bottom-14 md:w-12 md:h-12 w-10 h-10 justify-center p-2 bg-slate-200/20 rounded-full border-2 border-white ">
      <Link to="cart">
        <ShoppingCart className="w-6 h-6 md:w-8 md:h-8 text-[#ff6300]" />
        <div className="absolute md:-top-3 md:right-0 -top-2 right-0   font-semibold text-sm md:text-[16px] w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full text-white bg-[#ff6300]">
          <span>{cartItem.length}</span>
        </div>
      </Link>
    </div>
  );
}

export default CartIcon;
