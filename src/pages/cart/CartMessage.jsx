import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function CartMessage() {
  return (
    <div className="text-center">
      <p className="text-slate-100 text-2xl mb-2">No item in cart</p>

      <div className="text-sm text-slate-500 tracking-widest flex items-center justify-center">
        <span> Go to</span>
        <Link to="/shop">
          <div className="flex items-center justify-center">
            <span className="px-1.5 text-[#ff6300]">shop page</span>
            <span>
              <ArrowRight className="text-[#ff6300] w-4 h-4 mr-1" />
            </span>
          </div>
        </Link>
        <span> to add some products</span>
      </div>
    </div>
  );
}

export default CartMessage;
