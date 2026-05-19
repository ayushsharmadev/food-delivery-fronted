import { Link } from "react-router-dom";
import MobileNav from "./MobileNav";
import MainNav from "./MainNav";
import { Utensils } from "lucide-react";

const Header = () => {
  return (
    <div className="border-b-2 border-b-orange-500 py-6 bg-white">
      <div className="container mx-auto flex justify-between items-center px-4 md:px-0">
        <Link
          to="/"
          className="flex items-center gap-2 text-3xl font-bold tracking-tight text-orange-500"
        >
          <Utensils className="text-orange-500" size={30} />
          <span>ZaikaExpress</span>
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
