import { Menu, ShoppingCart, User, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Button from "../ui/Button";
import { useState } from "react";
import classes from "../components/Header.module.css";
import Logo from "../ui/Logo";
import { useSelector } from "react-redux";
import UsersLink from "../ui/UsersLink";

function Header() {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  const cartItems = useSelector((state) => state.cart.cart);

  return (
    <header className=" bg-slate-950/20 backdrop-blur-sm w-full z-50 transition-all duration-300  text-slate-300 fixed top-0 ">
      <div className="max-w-7xl mx-auto  font-semibold px-4 sm:px-6 lg:px-8 text-sm">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
          <Logo />
          <nav className="hidden md:block">
            <ul className="flex items-center gap-4">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive ? classes.navActive : classes.navlink
                  }
                  end
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/shop"
                  className={({ isActive }) =>
                    isActive ? classes.navActive : classes.navlink
                  }
                >
                  Shop
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/cart"
                  className={({ isActive }) =>
                    isActive ? classes.navActive : classes.navlink
                  }
                >
                  Cart
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/checkout"
                  className={({ isActive }) =>
                    isActive ? classes.navActive : classes.navlink
                  }
                >
                  CheckOut
                </NavLink>
              </li>
            </ul>
          </nav>
          <UsersLink cartItems={cartItems} />
          <button
            className="md:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setMobileMenuIsOpen((prev) => !prev)}
          >
            {mobileMenuIsOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>
      {mobileMenuIsOpen && (
        <nav className="md:hidden bg-slate-900/70 backdrop-blur-lg border-t border-b border-slate-800 animate-in slide-in-from-top duration-300">
          <ul className="px-4 py-4 sm:py-6 space-y-6 sm:space-x-4">
            <li>
              <NavLink onClick={() => setMobileMenuIsOpen(false)} to="/">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink onClick={() => setMobileMenuIsOpen(false)} to="/shop">
                Shop
              </NavLink>
            </li>
            <li>
              <NavLink onClick={() => setMobileMenuIsOpen(false)} to="/cart">
                Cart
              </NavLink>
            </li>
            <li>
              <NavLink
                onClick={() => setMobileMenuIsOpen(false)}
                to="'checkout"
              >
                CheckOut
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Header;
