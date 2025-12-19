import { Link } from "react-router-dom";
import Button from "../../ui/Button";
import { useDispatch } from "react-redux";
import { addToCart } from "../cart/cartSlice";

function ShopItems({ shopData }) {
  const shopId = shopData.id;

  const dispatch = useDispatch();

  return (
    <div className="lg:flex lg:items-center lg:justify-center overflow-hidden">
      <div className="px-4 py-6 text-center  flex flex-col items-center justify-center bg-slate-100/5 p-4 rounded-2xl">
        <div className="mb-5">
          <Link to={`${shopId}`}>
            <img
              src={shopData.images[0]}
              alt=""
              className="lg:w-[220px] lg:h-[220px] object-cover sm:w-[180px] sm:h-[180px] w-[150px] h-[150px] rounded-2xl mb-5 bg-white"
            />
          </Link>
        </div>
        <div className="flex flex-col items-center justify-center">
          <p className="text-slate-100 font-semibold pb-3.5 truncate max-w-40">
            {shopData.title}
          </p>
          <p className="text-slate-100 mb-4 font-semibold text-xl">
            ${shopData.price}
          </p>

          <Button type="small" onClick={() => dispatch(addToCart(shopData))}>
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ShopItems;
