import landingImage from "../assets/landing.png";
import appDownloadImage from "../assets/appDownload.png";
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import { toast } from "sonner";
import { 
  MapPin, 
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
  Award,
  ChevronRightSquare
} from "lucide-react";

// Mock Offers Banner Data with Premium Visual Stylings
const OFFERS = [
  {
    id: 1,
    title: "50% OFF up to ₹120",
    desc: "Use code WELCOME50 | Above ₹159",
    tag: "WELCOME OFFER",
    gradient: "from-[#1E293B] via-[#0F172A] to-black border-orange-500/20",
    badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/30",
  },
  {
    id: 2,
    title: "FREE DELIVERY",
    desc: "On your first 3 orders | No minimum",
    tag: "SPECIAL DEALS",
    gradient: "from-[#022C22] via-[#064E3B] to-[#022C22] border-emerald-500/20",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  },
  {
    id: 3,
    title: "Extra ₹75 Off GPay",
    desc: "Transactions above ₹399 | Once a week",
    tag: "GPAY EXCLUSIVE",
    gradient: "from-[#172554] via-[#1E3A8A] to-[#172554] border-blue-500/20",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  },
  {
    id: 4,
    title: "Biryani Fest: 45% Off",
    desc: "Top biryani outlets | Flat discounts",
    tag: "TRENDING FOOD",
    gradient: "from-[#451A03] via-[#78350F] to-[#451A03] border-amber-500/20",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  },
  {
    id: 5,
    title: "Midnight Feast: ₹100 Off",
    desc: "Valid 11 PM - 4 AM | Use LATEFEAST",
    tag: "LATE NIGHT CAFE",
    gradient: "from-[#3B0764] via-[#581C87] to-[#3B0764] border-purple-500/20",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  }
];

// Cuisines selection with stunning transparent-dish photos instead of basic emojis
const CUISINES = [
  { 
    name: "Biryani", 
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=200&auto=format&fit=crop", 
    query: "Biryani" 
  },
  { 
    name: "North Indian", 
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=200&auto=format&fit=crop", 
    query: "North Indian" 
  },
  { 
    name: "Thali Meals", 
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=200&auto=format&fit=crop", 
    query: "Thali" 
  },
  { 
    name: "South Indian", 
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=200&auto=format&fit=crop", 
    query: "Dosa" 
  },
  { 
    name: "Burgers", 
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=200&auto=format&fit=crop", 
    query: "Burger" 
  },
  { 
    name: "Gourmet Pizzas", 
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=200&auto=format&fit=crop", 
    query: "Pizza" 
  },
  { 
    name: "Chinese Wok", 
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=200&auto=format&fit=crop", 
    query: "Noodles" 
  },
  { 
    name: "Sweet Cakes", 
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=200&auto=format&fit=crop", 
    query: "Dessert" 
  },
  { 
    name: "Kebabs & Grills", 
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=200&auto=format&fit=crop", 
    query: "Kebab" 
  },
  { 
    name: "Cold Beverages", 
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=200&auto=format&fit=crop", 
    query: "shakes" 
  },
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
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=500&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=500&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=500&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=500&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=500&auto=format&fit=crop",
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
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=500&auto=format&fit=crop",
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
  const carouselRef = useRef<HTMLDivElement>(null);

  // Click handler for cuisine circles
  const handleCuisineClick = (cuisineQuery: string) => {
    const targetCity = selectedCity ? selectedCity.trim().toLowerCase() : "delhi";
    
    toast.info(`Craving ${cuisineQuery}? Searching in ${targetCity.toUpperCase()}... 🚀`, {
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
    <div className="flex flex-col gap-20 pb-16 select-none">
      
      {/* 2. PROMOTIONAL OFFERS SCROLLABLE CAROUSEL */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-orange-600 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Percent size={13} className="animate-pulse" /> Exclusive Discounts
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
              Best Deals for You
            </h2>
          </div>
          
          {/* Custom Sleek Scroll Navigation */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => scrollCarousel("left")}
              className="p-2.5 rounded-2xl border border-gray-150 bg-white hover:bg-orange-50 text-gray-800 hover:text-orange-600 shadow-[0_4px_12px_rgba(0,0,0,0.03)] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft size={20} className="stroke-[2.5]" />
            </button>
            <button 
              onClick={() => scrollCarousel("right")}
              className="p-2.5 rounded-2xl border border-gray-150 bg-white hover:bg-orange-50 text-gray-800 hover:text-orange-600 shadow-[0_4px_12px_rgba(0,0,0,0.03)] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <ChevronRight size={20} className="stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Scroll deck */}
        <div 
          ref={carouselRef}
          className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide snap-x scroll-smooth select-none [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {OFFERS.map((offer) => (
            <div 
              key={offer.id}
              className={`flex-shrink-0 w-[300px] md:w-[360px] rounded-[2rem] p-7 bg-gradient-to-br ${offer.gradient} text-white shadow-xl border border-white/10 hover:shadow-2xl transition-all duration-500 ease-out snap-start cursor-pointer transform hover:-translate-y-1.5 relative group`}
            >
              <span className={`absolute top-5 right-5 border text-[9px] font-black tracking-widest px-3 py-1 rounded-full ${offer.badgeColor}`}>
                {offer.tag}
              </span>
              <div className="flex flex-col h-full justify-between gap-8 mt-2">
                <div>
                  <h3 className="text-2xl font-black tracking-tight leading-snug group-hover:text-orange-100 transition-colors">{offer.title}</h3>
                  <p className="text-white/70 text-xs mt-1.5 font-medium leading-relaxed">{offer.desc}</p>
                </div>
                <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider bg-white/10 group-hover:bg-white/20 transition-all rounded-xl py-2.5 px-4 border border-white/10 w-fit">
                  Claim Deal <ChevronRightSquare size={13} className="ml-1 text-white/80" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. WHAT'S ON YOUR MIND? (CUISINE GALLERY REDESIGNED) */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="text-orange-600 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
            <Flame size={13} className="animate-pulse" /> Popular Cuisines
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
            What's on your mind?
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-6 mt-2">
          {CUISINES.map((cuisine, idx) => (
            <button
              key={idx}
              onClick={() => handleCuisineClick(cuisine.query)}
              className="flex flex-col items-center gap-3 group focus:outline-none cursor-pointer"
            >
              {/* Premium Circular Dish Plate with rotation mechanics */}
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-1 shadow-[0_8px_30px_rgba(0,0,0,0.03)] border border-gray-100 relative overflow-hidden transition-all duration-500 group-hover:scale-108 group-hover:-translate-y-1.5 group-hover:shadow-[0_15px_40px_rgba(249,115,22,0.15)] group-hover:border-orange-200">
                <img 
                  src={cuisine.image} 
                  alt={cuisine.name} 
                  className="w-full h-full object-cover rounded-full transition-transform duration-700 ease-out group-hover:rotate-12"
                />
                <span className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-300"></span>
              </div>
              <span className="text-xs md:text-sm font-black text-gray-700 group-hover:text-orange-600 transition-colors text-center tracking-tight leading-none">
                {cuisine.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. POPULAR RESTAURANT CHAINS IN INDIA */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <span className="text-orange-600 text-xs font-black uppercase tracking-widest">
            ⭐ Premium Partnerships
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
            Top Restaurant Chains in Delhi NCR
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {POPULAR_BRANDS.map((brand) => (
            <div
              key={brand.id}
              onClick={() => handleBrandClick(brand.name, brand.cuisineQuery)}
              className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_10px_35px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(249,115,22,0.08)] hover:border-orange-100 transition-all duration-500 overflow-hidden cursor-pointer group flex flex-col h-full transform hover:-translate-y-1.5"
            >
              {/* Image & Offers badge wrapper */}
              <div className="relative h-52 w-full overflow-hidden bg-gray-50">
                <img 
                  src={brand.image} 
                  alt={brand.name}
                  className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=350&auto=format&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-95"></div>
                
                {/* Premium floating discount chip */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md text-orange-600 text-[10px] font-black py-1.5 px-3.5 rounded-xl shadow uppercase tracking-wider flex items-center gap-1.5 border border-orange-100">
                  <Percent size={12} className="stroke-[2.5]" /> {brand.offer}
                </div>
              </div>

              {/* Description Content */}
              <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-black text-lg text-gray-900 group-hover:text-orange-500 transition-colors duration-300 leading-tight">
                      {brand.name}
                    </h3>
                    <div className="bg-emerald-600 text-white text-[11px] font-black px-2 py-0.5 rounded-lg flex items-center gap-0.5 shadow-sm shrink-0">
                      {brand.rating} <Star size={10} className="fill-white text-white" />
                    </div>
                  </div>
                  <p className="text-gray-500 text-xs font-semibold leading-relaxed truncate">{brand.cuisine}</p>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4 text-xs text-gray-500 font-bold">
                  <span className="flex items-center gap-1.5"><Clock size={15} className="text-gray-400" /> {brand.time}</span>
                  <span className="text-gray-900 font-black">{brand.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. EXPLORE CITIES BAR */}
      <div className="bg-gradient-to-tr from-gray-50 via-white to-gray-100 rounded-[2.5rem] p-8 md:p-12 border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)]">
        <h3 className="font-black text-2xl tracking-tight text-gray-900 mb-6 flex items-center gap-2">
          <MapPin className="text-orange-500" /> Explore other cities on ZaikaExpress
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
          {CITIES.map((c, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedCity(c.query);
                toast.success(`Welcome to ZaikaExpress ${c.name}! 🌟`);
                navigate(`/search/${c.query}`);
              }}
              className="bg-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 hover:text-white border border-gray-100 hover:border-orange-500 rounded-2xl py-3.5 px-4 text-center text-xs md:text-sm font-black text-gray-800 shadow-[0_4px_15px_rgba(0,0,0,0.02)] hover:shadow-orange-500/20 transition-all duration-300 cursor-pointer transform hover:-translate-y-0.5"
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* 6. TRUST VALUES & WHY ORDER SECTION */}
      <div className="grid md:grid-cols-4 gap-8 pt-2">
        <div className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-[0_10px_35px_rgba(0,0,0,0.02)] text-center flex flex-col items-center gap-4 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 shadow-inner">
            <ThumbsUp size={22} className="stroke-[2.5]" />
          </div>
          <h4 className="font-black text-gray-950 text-sm">Super Fast Delivery</h4>
          <p className="text-xs text-gray-500 leading-relaxed font-semibold">Hot piping food delivered straight from the pan to your dining table in 30 minutes!</p>
        </div>
        
        <div className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-[0_10px_35px_rgba(0,0,0,0.02)] text-center flex flex-col items-center gap-4 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 shadow-inner">
            <ShoppingBag size={22} className="stroke-[2.5]" />
          </div>
          <h4 className="font-black text-gray-950 text-sm">No Minimum Order Limit</h4>
          <p className="text-xs text-gray-500 leading-relaxed font-semibold">Craving a small chai or a full feast? Order as much or as little as you desire!</p>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-[0_10px_35px_rgba(0,0,0,0.02)] text-center flex flex-col items-center gap-4 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-500 shadow-inner">
            <Clock size={22} className="stroke-[2.5]" />
          </div>
          <h4 className="font-black text-gray-950 text-sm">Live Order Tracking</h4>
          <p className="text-xs text-gray-500 leading-relaxed font-semibold">Watch your delivery driver move on a real-time GPS map from the kitchen to your doorstep.</p>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-[0_10px_35px_rgba(0,0,0,0.02)] text-center flex flex-col items-center gap-4 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 shadow-inner">
            <Award size={22} className="stroke-[2.5]" />
          </div>
          <h4 className="font-black text-gray-950 text-sm">100% Hygienic Food</h4>
          <p className="text-xs text-gray-500 leading-relaxed font-semibold">Our partner kitchens comply with international food safety certifications and hygiene standards.</p>
        </div>
      </div>

      {/* 7. APP DOWNLOAD & CONVERSION BOX (PREMIUM REDESIGN) */}
      <div className="grid md:grid-cols-2 gap-12 bg-gradient-to-br from-[#0F172A] to-black text-white p-12 md:p-16 rounded-[3rem] relative overflow-hidden shadow-2xl border border-gray-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -z-0"></div>
        
        <div className="flex flex-col justify-center gap-6 z-10">
          <span className="bg-white/5 border border-white/10 text-orange-400 text-[10px] font-black tracking-widest uppercase w-fit px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
            <Smartphone size={13} className="animate-bounce" /> Exclusive App Privileges
          </span>
          <h3 className="font-black text-4xl md:text-5xl tracking-tight leading-tight">
            Order food even faster with the ZaikaExpress App
          </h3>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed font-semibold">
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
            className="w-full max-w-sm h-auto object-contain drop-shadow-[0_20px_50px_rgba(249,115,22,0.25)] transition-transform duration-500 hover:rotate-1 hover:scale-102"
          />
        </div>
      </div>

    </div>
  );
};

export default HomePage;
