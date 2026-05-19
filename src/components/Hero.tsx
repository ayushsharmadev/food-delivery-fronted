import SearchBar, { SearchForm } from "./SearchBar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import { Navigation, Sparkles, Star, Clock, Heart } from "lucide-react";

const Hero = () => {
  const navigate = useNavigate();
  const [selectedCity, setSelectedCity] = useState("");
  const [isDetecting, setIsDetecting] = useState(false);

  // Handle standard search submission (searches city)
  const handleSearchSubmit = (searchFormValues: SearchForm) => {
    const city = searchFormValues.searchQuery.trim().toLowerCase();
    if (!city) {
      toast.error("Please enter a valid city name.");
      return;
    }
    navigate({
      pathname: `/search/${city}`,
    });
  };

  // Simulate Geo location check and auto fill / redirect
  const handleDetectLocation = () => {
    setIsDetecting(true);
    const loadingToastId = toast.loading("Detecting your GPS location...");
    
    setTimeout(() => {
      setIsDetecting(false);
      setSelectedCity("delhi");
      toast.dismiss(loadingToastId);
      toast.success("Location auto-detected: Delhi NCR! 📍", {
        description: "Serving the finest kitchens and hot snacks around you.",
        duration: 3500,
      });

      // Automatically redirect after a tiny delay
      setTimeout(() => {
        navigate({
          pathname: `/search/delhi`,
        });
      }, 1200);
    }, 1800);
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-red-50 border-b border-orange-100 py-16 px-4 md:px-0 select-none">
      
      {/* Dynamic inline styles for animations */}
      <style>{`
        @keyframes float-y-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes float-y-fast {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes float-x {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(8px); }
        }
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }
        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-float-slow {
          animation: float-y-slow 5s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-y-fast 3.5s ease-in-out infinite;
        }
        .animate-float-x {
          animation: float-x 6s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        .animate-rotate-slow {
          animation: rotate-slow 30s linear infinite;
        }
      `}</style>

      {/* Decorative blurred blobs for premium backdrop depth */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-orange-200/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 right-20 w-80 h-80 bg-red-200/20 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto grid md:grid-cols-12 gap-10 items-center">
        
        {/* Left Side: Dynamic Text Content & Active Search */}
        <div className="md:col-span-7 flex flex-col gap-6 text-left md:pr-6">
          <div className="flex items-center gap-1.5 w-fit">
            <span className="bg-orange-100 text-orange-700 text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
              <Sparkles size={13} className="animate-pulse fill-orange-500 text-orange-500" /> Premium Indian Kitchens
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900 leading-tight">
            Your Favorite Food,<br />
            <span className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 bg-clip-text text-transparent">
              Delivered Hot & Fresh!
            </span>
          </h1>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl">
            Order from top-rated thali outlets, local street dhabas, premium bakeries, and fast-food partners. Hot food delivered in 30 minutes!
          </p>

          {/* Interactive Search Bar Box */}
          <div className="w-full max-w-xl mt-2 flex flex-col gap-3 relative">
            <div className="shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-full">
              <SearchBar
                placeHolder="Search by City or Town (e.g., Delhi, Mumbai, Bangalore)"
                onSubmit={handleSearchSubmit}
                searchQuery={selectedCity}
              />
            </div>
            
            <button 
              onClick={handleDetectLocation}
              disabled={isDetecting}
              className="flex items-center gap-2 text-xs md:text-sm font-bold text-orange-600 hover:text-orange-700 hover:underline w-fit pl-4 transition-colors disabled:opacity-50"
            >
              <Navigation size={15} className={`text-orange-500 ${isDetecting ? 'animate-spin' : 'animate-bounce'}`} />
              {isDetecting ? "Detecting GPS coordinates..." : "Detect my current location (GPS)"}
            </button>
          </div>
        </div>

        {/* Right Side: Creative Interactive Floating Collage */}
        <div className="md:col-span-5 relative flex justify-center items-center h-[350px] md:h-[450px]">
          
          {/* Background spinning abstract circle */}
          <div className="absolute w-[280px] h-[280px] md:w-[380px] md:h-[380px] border-2 border-dashed border-orange-200/60 rounded-full animate-rotate-slow -z-10"></div>

          {/* Center circular dish */}
          <div className="w-[240px] h-[240px] md:w-[320px] md:h-[320px] rounded-full p-2 bg-white shadow-2xl border-4 border-orange-100 overflow-hidden transform hover:scale-105 transition-transform duration-500 ease-out animate-pulse-slow">
            <img 
              src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop" 
              alt="Gourmet Indian Dish" 
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          {/* Floating Card A: Top-left - Rating card */}
          <div className="absolute top-10 left-0 md:-left-8 bg-white border border-gray-100 rounded-2xl p-3 shadow-xl flex items-center gap-2.5 animate-float-slow hover:shadow-2xl transition-shadow select-none">
            <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-sm shrink-0">
              ★
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black text-gray-900 leading-none">4.8 Rating</span>
              <span className="text-[10px] text-gray-400 font-bold mt-0.5">Top Outlets</span>
            </div>
          </div>

          {/* Floating Card B: Bottom-right - Fast Delivery card */}
          <div className="absolute bottom-10 right-0 md:-right-8 bg-white border border-gray-100 rounded-2xl p-3.5 shadow-xl flex items-center gap-3 animate-float-fast hover:shadow-2xl transition-shadow select-none">
            <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center shadow-inner shrink-0">
              <Clock size={20} className="stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black text-gray-900 leading-none">Under 30 Min</span>
              <span className="text-[10px] text-orange-500 font-extrabold mt-0.5 animate-pulse">Super Fast</span>
            </div>
          </div>

          {/* Floating Card C: Top-right - Heart / Love card */}
          <div className="absolute top-4 right-8 bg-gradient-to-tr from-rose-500 to-pink-500 text-white rounded-full p-2.5 shadow-lg animate-float-slow hover:scale-110 transition-transform cursor-pointer">
            <Heart size={18} className="fill-white stroke-white" />
          </div>

          {/* Floating Card D: Left-center - Special Discount sticker */}
          <div className="absolute bottom-16 left-4 md:-left-4 bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-full py-1.5 px-3 shadow-lg text-[10px] font-black uppercase tracking-wider animate-float-x">
            🔥 Flat 50% OFF
          </div>

        </div>

      </div>
    </div>
  );
};

export default Hero;
