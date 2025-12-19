import { Link } from "react-router-dom";

function Logo() {
  return (
    <>
      <Link to="/">
        <div className="flex items-center justify-center space-x-2">
          <img src="cheqout.png" className="w-8 h-8" alt="Cheqout" />
          <small className="text-sm">CHEQOUT</small>
        </div>
      </Link>
    </>
  );
}

export default Logo;
