import { useSelector } from "react-redux";
import CartList from "./CartList";
import CartMessage from "./CartMessage";

function CartLists() {
  const cart = useSelector((state) => state.cart.cart);

  return (
    <div className="flex flex-col gap-6 ">
      {cart.length >= 1 ? (
        cart?.map((item) => <CartList cart={item} key={item.id} />)
      ) : (
        <CartMessage />
      )}
    </div>
  );
}

export default CartLists;
