import { Link } from "react-router-dom";
import Button from "../ui/Button";
import { useDispatch } from "react-redux";
import { addToCart } from "../pages/cart/cartSlice";

function EightProducts({ product }) {
  const dispatch = useDispatch();
  // console.log(product);
  return (
    <div className=" overflow-hidden px-2 py-4 text-center  flex flex-col items-center sm:w-[200px] justify-center bg-slate-100/5 p-4 rounded-2xl">
      <Link to={`shop/${product.id}`}>
        <img
          src={product.images[0]}
          alt="Image"
          className="lg:w-[220px] lg:h-[260px] object-cover sm:w-[180px] sm:h-[200px] w-[150px] h-[180px] rounded-2xl mb-5 bg-white"
        />
      </Link>
      <div className="flex flex-col items-center justify-center mt-2">
        <p className="text-slate-200 font-semibold mb-3 text-sm truncate max-w-40">
          {product.title}
        </p>
        <p className="font-semibold text-slate-200 text-xl mb-4  ">
          ${product.price}
        </p>
        <Button type="small" onClick={() => dispatch(addToCart(product))}>
          Add to Cart
        </Button>
      </div>
    </div>
  );
}

export default EightProducts;
