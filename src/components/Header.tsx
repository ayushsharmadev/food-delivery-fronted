import { Link } from "react-router-dom";
import MobileNav from "./MobileNav";
import MainNav from "./MainNav";
import { UtensilsCrossed } from "lucide-react";

const Header = () => {
  return (
    <div className="border-b-2 border-b-orange-500 py-6 bg-white shadow-sm">
      <div className="container mx-auto flex justify-between items-center px-4 md:px-0">
        <Link
          to="/"
          className="flex items-center gap-2.5 group focus:outline-none select-none"
        >
          <div className="bg-gradient-to-tr from-orange-500 to-red-600 p-2 rounded-xl text-white shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-orange-500/30">
            <UtensilsCrossed size={22} className="stroke-[2.5]" />
          </div>
          <span className="text-2xl md:text-3xl font-black tracking-tight bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 bg-clip-text text-transparent group-hover:from-orange-600 group-hover:to-red-700 transition-all duration-300">
            Zaika<span className="text-gray-900 font-extrabold">Express</span>
          </span>
        </Link>
        <div className="md:hidden">
          <MobileNav />
        </div>
        <div className="hidden md:block">
          <MainNav />
        </div>
      </div>
    </div>
  );
};

export default Header;
