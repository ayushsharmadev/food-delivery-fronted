import { UtensilsCrossed } from "lucide-react";

const Footer = () => {
  return (
    <div className="bg-gradient-to-r from-orange-600 to-red-600 py-10 text-white border-t border-orange-500">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6 px-4 md:px-0">
        <div className="flex items-center gap-2 select-none">
          <div className="bg-white text-orange-600 p-1.5 rounded-lg shadow-sm">
            <UtensilsCrossed size={18} className="stroke-[2.5]" />
          </div>
          <span className="text-2xl font-black tracking-tight text-white">
            Zaika<span className="text-orange-200">Express</span>
          </span>
        </div>
        <span className="font-bold tracking-tight flex gap-6 text-sm text-orange-100 transition-colors">
          <span className="cursor-pointer hover:underline hover:text-white">Privacy Policy</span>
          <span className="cursor-pointer hover:underline hover:text-white">Terms of Service</span>
        </span>
      </div>
    </div>
  );
};

export default Footer;
