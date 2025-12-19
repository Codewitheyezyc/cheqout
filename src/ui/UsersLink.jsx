import { Link } from "react-router-dom";
import Button from "./Button";
import { ShoppingCart, User } from "lucide-react";

function UsersLink({ cartItems }) {
  return (
    <div className="md:flex items-center gap-8 hidden ">
      <Link to="/cart">
        <div className="relative">
          <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 border rounded-full p-1" />

          <span
            className="w-4 h-4 rounded-full bg-amber-600 absolute -top-1.5 -
              left-3.5 flex items-center justify-center"
          >
            {cartItems?.length || 0}
          </span>
        </div>
      </Link>
      <Button className="w-5 h-5 sm:w-6 sm:h-6">Signup</Button>
      <User className="w-5 h-5 sm:w-6 sm:h-6" />
    </div>
  );
}

export default UsersLink;
