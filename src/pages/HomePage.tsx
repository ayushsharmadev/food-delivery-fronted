import landingImage from "../assets/landing.png";
import appDownloadImage from "../assets/appDownload.png";
import SearchBar, { SearchForm } from "@/components/SearchBar";
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import { toast } from "sonner";
import { 
  MapPin, 
  Navigation, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  Star, 
  Percent, 
  Smartphone, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight, 
  Flame, 
  ThumbsUp, 
  ShoppingBag,
  Award
} from "lucide-react";

// Mock Offers Banner Data
const OFFERS = [
  {
    id: 1,
    title: "50% OFF up to ₹120",
    desc: "Use code WELCOME50 | Above ₹159",
    tag: "WELCOME OFFER",
    gradient: "from-rose-500 via-pink-600 to-red-500",
    badgeColor: "bg-red-950 text-red-200 border-red-800",
  },
  {
    id: 2,
    title: "FREE DELIVERY",
    desc: "On your first 3 orders | No minimum",
    tag: "SPECIAL DEALS",
    gradient: "from-emerald-500 via-teal-600 to-cyan-500",
    badgeColor: "bg-emerald-950 text-emerald-200 border-emerald-800",
  },
  {
    id: 3,
    title: "Extra ₹75 Off with GPay",
    desc: "On transactions above ₹399 | Once a week",
    tag: "GPAY EXCLUSIVE",
    gradient: "from-blue-600 via-indigo-600 to-violet-600",
    badgeColor: "bg-blue-950 text-blue-200 border-blue-800",
  },
  {
    id: 4,
    title: "Biryani Festival: 45% Off",
    desc: "Top biryani outlets | Flat discounts",
    tag: "TRENDING FOOD",
    gradient: "from-amber-500 via-orange-600 to-red-600",
    badgeColor: "bg-amber-950 text-amber-200 border-amber-800",
  },
  {
    id: 5,
    title: "Midnight Munchies: ₹100 Off",
    desc: "Valid 11 PM - 4 AM | Use LATEFEAST",
    tag: "LATE NIGHT CAFE",
    gradient: "from-violet-600 via-purple-700 to-fuchsia-600",
    badgeColor: "bg-violet-950 text-violet-200 border-violet-850",
  }
];

// Cuisines Circular Selection Data
const CUISINES = [
  { name: "Biryani", icon: "🍛", query: "Biryani" },
  { name: "North Indian", icon: "🫓", query: "North Indian" },
  { name: "Thali", icon: "🍱", query: "Thali" },
  { name: "South Indian", icon: "🥞", query: "Dosa" },
  { name: "Burgers", icon: "🍔", query: "Burger" },
  { name: "Pizza", icon: "🍕", query: "Pizza" },
  { name: "Noodles & Momos", icon: "🍜", query: "Noodles" },
  { name: "Desserts & Cakes", icon: "🍰", query: "Dessert" },
  { name: "Rolls & Wraps", icon: "🌯", query: "Roll" },
  { name: "Chaat & Snacks", icon: "🧆", query: "Chaat" },
];

// Top Brands / Popular Restaurants
const POPULAR_BRANDS = [
  {
    id: "brand1",
    name: "Biryani Blues",
    cuisine: "Biryani, Hyderabadi, North Indian",
    rating: 4.4,
    time: "25-30 mins",
    price: "₹250 for two",
    offer: "50% OFF up to ₹120",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=400&auto=format&fit=crop",
    cuisineQuery: "Biryani",
  },
  {
    id: "brand2",
    name: "The Punjabi Dhaba",
    cuisine: "North Indian, Thali, Paneer",
    rating: 4.3,
    time: "30-35 mins",
    price: "₹300 for two",
    offer: "Buy 1 Get 1 Free",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=400&auto=format&fit=crop",
    cuisineQuery: "North Indian",
  },
  {
    id: "brand3",
    name: "Dosa Plaza",
    cuisine: "South Indian, Dosa, Idli",
    rating: 4.5,
    time: "20-25 mins",
    price: "₹200 for two",
    offer: "FREE Delivery",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=400&auto=format&fit=crop",
    cuisineQuery: "Dosa",
  },
  {
    id: "brand4",
    name: "Wow! Momo & Chinese",
    cuisine: "Chinese, Momos, Noodles",
    rating: 4.2,
    time: "15-20 mins",
    price: "₹150 for two",
    offer: "Flat 20% OFF",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=400&auto=format&fit=crop",
    cuisineQuery: "Chinese",
  },
  {
    id: "brand5",
    name: "Keventers Milkshakes",
    cuisine: "Beverages, Shakes, Desserts",
    rating: 4.6,
    time: "25-30 mins",
    price: "₹220 for two",
    offer: "Flat ₹50 OFF",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=400&auto=format&fit=crop",
    cuisineQuery: "Dessert",
  },
  {
    id: "brand6",
    name: "Royal Sweet Palace",
    cuisine: "Desserts, Mithai, Indian Sweets",
    rating: 4.7,
    time: "20-25 mins",
    price: "₹180 for two",
    offer: "Flat 30% OFF",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=400&auto=format&fit=crop",
    cuisineQuery: "Sweets",
  }
];

// Top Indian Cities
const CITIES = [
  { name: "Delhi NCR", query: "delhi" },
  { name: "Mumbai", query: "mumbai" },
  { name: "Bangalore", query: "bangalore" },
  { name: "Hyderabad", query: "hyderabad" },
  { name: "Pune", query: "pune" },
  { name: "Chennai", query: "chennai" },
  { name: "Kolkata", query: "kolkata" },
  { name: "Jaipur", query: "jaipur" }
];

const HomePage = () => {
  const navigate = useNavigate();
  const [selectedCity, setSelectedCity] = useState("");
  const [isDetecting, setIsDetecting] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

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

  // Click handler for cuisine circles
  const handleCuisineClick = (cuisineQuery: string) => {
    const targetCity = selectedCity ? selectedCity.trim().toLowerCase() : "delhi";
    
    toast.info(`Craving ${cuisineQuery}? Searching in ${targetCity.toUpperCase()} NCR... 🚀`, {
      duration: 2500,
    });
    
    navigate({
      pathname: `/search/${targetCity}`,
      search: `?searchQuery=${encodeURIComponent(cuisineQuery)}`,
    });
  };

  // Click handler for popular restaurant brands
  const handleBrandClick = (brandName: string, cuisineQuery: string) => {
    const targetCity = selectedCity ? selectedCity.trim().toLowerCase() : "delhi";
    
    toast.success(`Opening ${brandName}! Pre-filtering for ${cuisineQuery}... ✨`);
    
    navigate({
      pathname: `/search/${targetCity}`,
      search: `?searchQuery=${encodeURIComponent(brandName)}`,
    });
  };

  // Horizontal Carousel Scrolling handlers
  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const { scrollLeft } = carouselRef.current;
      const amount = direction === "left" ? -400 : 400;
      carouselRef.current.scrollTo({
        left: scrollLeft + amount,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="flex flex-col gap-14 pb-10">
      
      {/* 1. HERO SECTION WITH DETECT LOCATION & GLOWING ACCENTS */}
      <div className="relative overflow-hidden md:px-20 bg-gradient-to-tr from-orange-50 via-white to-red-50 rounded-3xl shadow-xl border border-orange-100 py-12 px-6 flex flex-col gap-6 text-center -mt-16 z-10 transition-all duration-300 hover:shadow-2xl">
        <div className="absolute top-0 right-0 w-44 h-44 bg-orange-200/30 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-red-200/20 rounded-full blur-3xl -z-10"></div>

        <div className="flex items-center justify-center gap-2 mb-1">
          <span className="bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1">
            <Sparkles size={13} className="animate-pulse" /> Real-time Delivery & Fast Service
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 bg-clip-text text-transparent">
          Tuck into a takeaway today
        </h1>
        <p className="text-gray-600 text-base md:text-xl max-w-xl mx-auto -mt-2">
          Delicious food, local street dhabas, and premium restaurant chains at your doorstep!
        </p>

        {/* Search wrapper with Detect Location button */}
        <div className="w-full max-w-2xl mx-auto mt-2 flex flex-col gap-3 relative">
          <SearchBar
            placeHolder="Search by City or Town (e.g., Delhi, Mumbai, Pune)"
            onSubmit={handleSearchSubmit}
            searchQuery={selectedCity}
          />
          
          <button 
            onClick={handleDetectLocation}
            disabled={isDetecting}
            className="flex items-center justify-center gap-2 text-xs md:text-sm font-semibold text-orange-600 hover:text-orange-700 hover:underline mx-auto transition-colors disabled:opacity-50"
          >
            <Navigation size={15} className={`text-orange-500 ${isDetecting ? 'animate-spin' : 'animate-bounce'}`} />
            {isDetecting ? "Fetching Location..." : "Detect my current location (GPS)"}
          </button>
        </div>
      </div>

      {/* 2. PROMOTIONAL OFFERS SCROLLABLE CAROUSEL */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
              <Percent className="text-red-500" /> Best Deals for You
            </h2>
            <p className="text-sm text-gray-500">Exciting discounts, cashbacks, and flat offer deals</p>
          </div>
          {/* Scroll Navigation */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => scrollCarousel("left")}
              className="p-2 rounded-full border border-gray-200 bg-white hover:bg-orange-50 text-gray-700 hover:text-orange-600 shadow transition-all duration-200"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => scrollCarousel("right")}
              className="p-2 rounded-full border border-gray-200 bg-white hover:bg-orange-50 text-gray-700 hover:text-orange-600 shadow transition-all duration-200"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Scroll deck */}
        <div 
          ref={carouselRef}
          className="flex overflow-x-auto gap-5 pb-4 scrollbar-hide snap-x scroll-smooth select-none [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {OFFERS.map((offer) => (
            <div 
              key={offer.id}
              className={`flex-shrink-0 w-80 md:w-96 rounded-2xl p-6 bg-gradient-to-r ${offer.gradient} text-white shadow-lg border border-white/10 hover:shadow-xl transition-all duration-300 snap-start cursor-pointer transform hover:-translate-y-1 relative`}
            >
              <span className={`absolute top-4 right-4 border text-[10px] font-bold px-2 py-0.5 rounded-full ${offer.badgeColor}`}>
                {offer.tag}
              </span>
              <div className="flex flex-col h-full justify-between gap-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">{offer.title}</h3>
                  <p className="text-white/80 text-xs md:text-sm mt-1">{offer.desc}</p>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold bg-white/20 hover:bg-white/30 transition-all rounded-lg py-2 px-3 border border-white/20 w-fit">
                  Order Now & Save
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. WHAT'S ON YOUR MIND? (CUISINE CIRCLE LIST) */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            <Flame className="text-orange-500 fill-orange-500" /> What's on your mind?
          </h2>
          <p className="text-sm text-gray-500">Browse hot categories and traditional food varieties</p>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-5 md:grid-cols-10 gap-4 justify-items-center mt-2">
          {CUISINES.map((cuisine, idx) => (
            <button
              key={idx}
              onClick={() => handleCuisineClick(cuisine.query)}
              className="flex flex-col items-center gap-2 group focus:outline-none"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-orange-50 hover:bg-orange-100 border border-orange-100 rounded-full flex items-center justify-center text-3xl md:text-4xl shadow-md transition-all duration-300 transform group-hover:scale-110 group-hover:-translate-y-1 relative group-hover:shadow-lg">
                <span role="img" aria-label={cuisine.name}>{cuisine.icon}</span>
                <span className="absolute inset-0 rounded-full border-2 border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </div>
              <span className="text-xs md:text-sm font-bold text-gray-700 group-hover:text-orange-600 transition-colors text-center">
                {cuisine.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. POPULAR RESTAURANT CHAINS IN INDIA */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            <TrendingUp className="text-orange-600" /> Top Restaurant Chains in Delhi NCR
          </h2>
          <p className="text-sm text-gray-500">Highly rated food hubs and premium brand partners</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {POPULAR_BRANDS.map((brand) => (
            <div
              key={brand.id}
              onClick={() => handleBrandClick(brand.name, brand.cuisineQuery)}
              className="bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-xl hover:border-orange-100 transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col h-full"
            >
              {/* Image & Offers badge wrapper */}
              <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <img 
                  src={brand.image} 
                  alt={brand.name}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback block background if image is not reachable
                    e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=350&auto=format&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-3 left-3 bg-gradient-to-r from-orange-500 to-red-600 text-white text-[11px] md:text-xs font-black py-1 px-3.5 rounded-lg shadow uppercase tracking-wide flex items-center gap-1 animate-pulse">
                  <Percent size={12} /> {brand.offer}
                </div>
              </div>

              {/* Description Content */}
              <div className="p-4 flex flex-col justify-between flex-1 gap-2">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-lg text-gray-900 group-hover:text-orange-600 transition-colors">
                      {brand.name}
                    </h3>
                    <div className="bg-emerald-600 text-white text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 shadow-sm shrink-0">
                      {brand.rating} <Star size={11} className="fill-white text-white" />
                    </div>
                  </div>
                  <p className="text-gray-500 text-xs mt-1 font-medium truncate">{brand.cuisine}</p>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-1 text-xs text-gray-600 font-semibold">
                  <span className="flex items-center gap-1"><Clock size={14} className="text-gray-400" /> {brand.time}</span>
                  <span className="text-gray-950 font-bold">{brand.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. EXPLORE CITIES BAR */}
      <div className="bg-gradient-to-tr from-gray-50 to-gray-100 rounded-3xl p-6 md:p-8 border border-gray-200">
        <h3 className="font-extrabold text-xl text-gray-900 mb-4 flex items-center gap-2">
          <MapPin className="text-orange-500" /> Explore other cities on ZaikaExpress
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
          {CITIES.map((c, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedCity(c.query);
                toast.success(`Welcome to ZaikaExpress ${c.name}! 🌟`);
                navigate(`/search/${c.query}`);
              }}
              className="bg-white hover:bg-orange-500 hover:text-white border border-gray-200 hover:border-orange-500 rounded-xl py-2.5 px-3 text-center text-xs md:text-sm font-bold text-gray-700 shadow-sm transition-all duration-200 cursor-pointer transform hover:-translate-y-0.5"
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* 6. TRUST VALUES & WHY ORDER SECTION */}
      <div className="grid md:grid-cols-4 gap-6 pt-2">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500">
            <ThumbsUp size={24} />
          </div>
          <h4 className="font-extrabold text-gray-800 text-sm">Super Fast Delivery</h4>
          <p className="text-xs text-gray-500 leading-relaxed">Hot piping food delivered straight from the pan to your dining table in 30 minutes!</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-500">
            <ShoppingBag size={24} />
          </div>
          <h4 className="font-extrabold text-gray-800 text-sm">No Minimum Order Limit</h4>
          <p className="text-xs text-gray-500 leading-relaxed">Craving a small chai or a full feast? Order as much or as little as you desire!</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-500">
            <Clock size={24} />
          </div>
          <h4 className="font-extrabold text-gray-800 text-sm">Live Order Tracking</h4>
          <p className="text-xs text-gray-500 leading-relaxed">Watch your delivery driver move on a real-time GPS map from the kitchen to your doorstep.</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500">
            <ShieldCheck size={24} />
          </div>
          <h4 className="font-extrabold text-gray-800 text-sm">100% Hygienic Food</h4>
          <p className="text-xs text-gray-500 leading-relaxed">Our partner kitchens comply with international food safety certifications and hygiene standards.</p>
        </div>
      </div>

      {/* 7. APP DOWNLOAD & CONVERSION BOX */}
      <div className="grid md:grid-cols-2 gap-10 bg-gradient-to-tr from-gray-900 to-black text-white p-10 md:p-14 rounded-3xl relative overflow-hidden shadow-2xl border border-gray-800">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="flex flex-col justify-center gap-6 z-10">
          <span className="bg-orange-500/20 text-orange-400 text-xs font-extrabold tracking-widest uppercase w-fit px-3 py-1 rounded-full border border-orange-500/30 flex items-center gap-1.5">
            <Smartphone size={13} className="animate-bounce" /> Exclusive App Privileges
          </span>
          <h3 className="font-black text-4xl md:text-5xl tracking-tight leading-tight">
            Order food even faster with the ZaikaExpress App
          </h3>
          <p className="text-gray-400 text-base leading-relaxed">
            Download our fast, lightweight mobile app to receive immediate cashback, custom location notifications, lightning fast orders, and direct live driver chat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <img 
              src={appDownloadImage} 
              alt="Download ZaikaExpress Android & iOS Apps"
              className="h-16 w-auto object-contain cursor-pointer transition-transform hover:scale-105 active:scale-95" 
            />
          </div>
        </div>
        <div className="flex justify-center items-center relative z-10 mt-6 md:mt-0">
          <img 
            src={landingImage} 
            alt="ZaikaExpress Mobile Preview"
            className="w-full max-w-sm h-auto object-contain drop-shadow-[0_20px_50px_rgba(249,115,22,0.3)] transition-transform duration-300 hover:rotate-1 hover:scale-102"
          />
        </div>
      </div>

    </div>
  );
};

export default HomePage;
