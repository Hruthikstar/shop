import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Package, Truck, Shield, Award, ChevronRight, Phone, ShoppingCart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import ChocolateImg from "../assets/chocolate.jpg";
const chocolateProducts = [
  { id: 1, name: "TIFFANY DELUXE", basePrice: 40, description: "Tiffany Deluxe Chocolate", image: ChocolateImg },
  { id: 2, name: "COCON JELLY", basePrice: 40, description: "Coconut Jelly Chocolate", image: ChocolateImg },
  { id: 3, name: "BONJEM", basePrice: 120, description: "Bonjem Special", image: ChocolateImg },
  { id: 4, name: "THAI CHEW CANDY", basePrice: 70, description: "Thai Chew Candy", image: ChocolateImg },
  { id: 5, name: "SWISS JELLY", basePrice: 65, description: "Swiss Jelly Candy", image: ChocolateImg },
  { id: 6, name: "MOON", basePrice: 65, description: "Moon Chocolate", image: ChocolateImg },
  { id: 7, name: "CREAM FUDGE", basePrice: 65, description: "Cream Fudge", image: ChocolateImg },
  { id: 8, name: "BLUES", basePrice: 65, description: "Blues Chocolate", image: ChocolateImg },
  { id: 9, name: "COCOA BEAN CHOCOLATE", basePrice: 65, description: "Pure Cocoa Bean Chocolate", image: ChocolateImg },
  { id: 10, name: "BAYTIN", basePrice: 70, description: "Baytin Chocolate", image: ChocolateImg },
  { id: 11, name: "TRUFFLE BALLS", basePrice: 70, description: "Chocolate Truffle Balls", image: ChocolateImg },
  { id: 12, name: "LEXUS", basePrice: 70, description: "Lexus Premium Chocolate", image: ChocolateImg },
  { id: 13, name: "LOPPYS", basePrice: 70, description: "Loppys Chocolate", image: ChocolateImg },
  { id: 14, name: "FONDELLA", basePrice: 70, description: "Fondella Chocolate", image: ChocolateImg },
  { id: 15, name: "MADEX", basePrice: 75, description: "Madex Premium", image: ChocolateImg },
  { id: 16, name: "SAPPHIRE", basePrice: 75, description: "Sapphire Chocolate", image: ChocolateImg },
  { id: 17, name: "COCOA BULLET", basePrice: 75, description: "Cocoa Bullet", image: ChocolateImg },
  { id: 18, name: "AKSU", basePrice: 75, description: "Aksu Chocolate", image: ChocolateImg },
  { id: 19, name: "HANDMADE", basePrice: 75, description: "Handmade Chocolate", image: ChocolateImg },
  { id: 20, name: "MARISELLA", basePrice: 80, description: "Marisella Premium", image: ChocolateImg },
  { id: 21, name: "SORAY", basePrice: 60, description: "Soray Chocolate", image: ChocolateImg },
  { id: 22, name: "BOYS", basePrice: 60, description: "Boys Special Chocolate", image: ChocolateImg },
  { id: 23, name: "GIRLS", basePrice: 60, description: "Girls Special Chocolate", image: ChocolateImg },
  { id: 24, name: "STONE CANDY", basePrice: 40, description: "Stone Candy", image: ChocolateImg },
  { id: 25, name: "LOVE CANDY", basePrice: 25, description: "Love Candy", image: ChocolateImg },
  { id: 26, name: "LADIO DATES CHOCOLATE", basePrice: 120, description: "Ladio Dates Chocolate", image: ChocolateImg },
  { id: 27, name: "SALSA DARK DATES CHOCOLATE", basePrice: 110, description: "Salsa Dark Dates Chocolate", image: ChocolateImg },
  { id: 28, name: "SALSA YELLOW BROWN DATES CHOCOLATE", basePrice: 110, description: "Salsa Yellow Brown Dates", image: ChocolateImg },
  { id: 29, name: "SALSA YELLOW DATES CHOCOLATE", basePrice: 110, description: "Salsa Yellow Dates", image: ChocolateImg },
  { id: 30, name: "SALSA GOLD DATES CHOCOLATE", basePrice: 110, description: "Salsa Gold Dates", image: ChocolateImg },
  { id: 31, name: "SALSA WHITE DATES CHOCOLATE", basePrice: 110, description: "Salsa White Dates", image: ChocolateImg },
  { id: 32, name: "SALSA VALETINE RED DATES CHOCOLATE", basePrice: 110, description: "Salsa Valentine Red Dates", image: ChocolateImg },
  
  // Additional chocolates from PDF (Sheet 2)
  { id: 33, name: "LOTUS KUNAFA SMALL", basePrice: 50, description: "Lotus Kunafa Small", image: ChocolateImg },
  { id: 34, name: "KUNAFA GOLD", basePrice: 55, description: "Kunafa Gold", image: ChocolateImg },
  { id: 35, name: "DUBAI MILAN KUNAFA", basePrice: 400, description: "Dubai Milan Kunafa 45g", image: ChocolateImg },
  { id: 36, name: "KUNAFA CHOCOLATE", basePrice: 500, description: "Kunafa Chocolate 200g", image: ChocolateImg },
  { id: 37, name: "DREAM DUBAI KUNAFA CHOCOLATE", basePrice: 500, description: "Dream Dubai Kunafa 130g", image: ChocolateImg },
  { id: 38, name: "G3 DUBAI CHOCOLATE GREEN", basePrice: 500, description: "G3 Dubai Chocolate Green 100g", image: ChocolateImg },
  { id: 39, name: "G3 DUBAI CHOCOLATE", basePrice: 500, description: "G3 Dubai Chocolate 100g", image: ChocolateImg },
  { id: 40, name: "ARABIAN TREATZ KUNAFA STRAWBERRY", basePrice: 600, description: "Kunafa Strawberry 100g", image: ChocolateImg },
  { id: 41, name: "ARABIAN TREATZ KUNAFA PISTACHIO", basePrice: 600, description: "Kunafa Pistachio 100g", image: ChocolateImg },
  { id: 42, name: "ARABIAN TREATZ KUNAFA MANGO", basePrice: 600, description: "Kunafa Mango 100g", image: ChocolateImg },
  { id: 43, name: "KUNAFA LIMITED EDITION", basePrice: 420, description: "Limited Edition 50g", image: ChocolateImg },
  { id: 44, name: "MILLENNIUM DARK CHOCOLATE 99%", basePrice: 600, description: "Dark Chocolate 99% 100g", image: ChocolateImg },
  { id: 45, name: "MILLENNIUM BRUT DARK CHOCOLATE 74%", basePrice: 600, description: "Dark Chocolate 74% 100g", image: ChocolateImg },
  { id: 46, name: "LINDT DARK CHOCOLATE 70%", basePrice: 600, description: "Lindt Dark 70% 100g", image: ChocolateImg },
  { id: 47, name: "GALAXY DARK CHOCOLATE", basePrice: 130, description: "Galaxy Dark 36g", image: ChocolateImg },
  { id: 48, name: "GALAXY SMOOTH WHITE", basePrice: 130, description: "Galaxy White 38g", image: ChocolateImg },
  { id: 49, name: "FIDJI CAPPUCCINO", basePrice: 320, description: "Fidji Cappuccino 90g", image: ChocolateImg },
  { id: 50, name: "FIDJI STRAWBERRY", basePrice: 320, description: "Fidji Strawberry 90g", image: ChocolateImg },
  { id: 51, name: "FIDJI HAZELNUT", basePrice: 320, description: "Fidji Hazelnut 90g", image: ChocolateImg },
  { id: 52, name: "KIT KAT DARK CHOCOLATE", basePrice: 220, description: "Kit Kat Dark 150g", image: ChocolateImg },
  { id: 53, name: "KIT KAT DELIGHT", basePrice: 220, description: "Kit Kat Delight 150g", image: ChocolateImg },
  { id: 54, name: "SNICKERS 50G", basePrice: 70, description: "Snickers 50g", image: ChocolateImg },
  { id: 55, name: "TWIX 50G", basePrice: 70, description: "Twix 50g", image: ChocolateImg },
  { id: 56, name: "KIT KAT 4PCS", basePrice: 90, description: "Kit Kat 4pcs 41.5g", image: ChocolateImg },
  { id: 57, name: "MARS 90", basePrice: 90, description: "Mars 20g", image: ChocolateImg },
  { id: 58, name: "SNICKERS CARAMEL", basePrice: 145, description: "Snickers Caramel 42g", image: ChocolateImg },
  { id: 59, name: "MILK CHOCOLATE", basePrice: 62, description: "Milk Chocolate", image: ChocolateImg },
  { id: 60, name: "KIT KAT 8PCS PACK", basePrice: 400, description: "Kit Kat 8pcs 141.6g", image: ChocolateImg },
  { id: 61, name: "SNICKERS 5PCS PACK", basePrice: 250, description: "Snickers 5pcs 115g", image: ChocolateImg },
  { id: 62, name: "KINDER CARDS 76G", basePrice: 500, description: "Kinder Cards 76g", image: ChocolateImg },
  { id: 63, name: "KINDER CARDS 256G", basePrice: 1099, description: "Kinder Cards 256g", image: ChocolateImg },
  { id: 64, name: "KINDER CHOCOLATE", basePrice: 25, description: "Kinder Chocolate 14g", image: ChocolateImg },
  { id: 65, name: "KINDER CREAMY", basePrice: 30, description: "Kinder Creamy 19g", image: ChocolateImg },
  { id: 66, name: "HERSHEY'S EXTRA CREAMY", basePrice: 500, description: "Hershey's Extra Creamy 50g", image: ChocolateImg },
  { id: 67, name: "HERSHEY'S SPECIAL DARK", basePrice: 500, description: "Hershey's Dark 50g", image: ChocolateImg },
  { id: 68, name: "DAIRY MILK WHOLENUT", basePrice: 2000, description: "Dairy Milk Wholenut 300g", image: ChocolateImg },
  { id: 69, name: "DAIRY MILK TRIPPLE CHOCOLATE", basePrice: 2000, description: "Triple Chocolate 300g", image: ChocolateImg },
  { id: 70, name: "DAIRY MILK CHOCOLATE", basePrice: 2000, description: "Dairy Milk 300g", image: ChocolateImg },
  { id: 71, name: "KINDER JOY", basePrice: 50, description: "Kinder Joy 20g", image: ChocolateImg },
  { id: 72, name: "TOBLERONE 35G", basePrice: 90, description: "Toblerone 35g", image: ChocolateImg },
  { id: 73, name: "DUBAI CHOCOLATE PACKET", basePrice: 1500, description: "Dubai Chocolate 200g", image: ChocolateImg },
  { id: 74, name: "TOBLERONE MILK CHOCOLATE 100G", basePrice: 325, description: "Toblerone Milk 100g", image: ChocolateImg },
  { id: 75, name: "TOBLERONE WHITE CHOCOLATE", basePrice: 325, description: "Toblerone White 100g", image: ChocolateImg },
  { id: 76, name: "TOBLERONE SALTED CARAMEL", basePrice: 325, description: "Toblerone Salted Caramel 100g", image: ChocolateImg },
  { id: 77, name: "TOBLERONE RAISINS", basePrice: 325, description: "Toblerone Raisins 100g", image: ChocolateImg },
  { id: 78, name: "TOBLERONE 200G PACKET", basePrice: 1099, description: "Toblerone 200g", image: ChocolateImg },
  { id: 79, name: "DAIM CHOCOLATE PACKET", basePrice: 780, description: "Daim Chocolate 200g", image: ChocolateImg },
  { id: 80, name: "JEWELS GALAXY CHOCOLATE BOX", basePrice: 1499, description: "Galaxy Jewels 383g", image: ChocolateImg },
  { id: 81, name: "CHOCO TIDO", basePrice: 20, description: "Choco Tido 18g", image: ChocolateImg },
  { id: 82, name: "SAFARI", basePrice: 30, description: "Safari 22g", image: ChocolateImg },
  { id: 83, name: "HERSHEY'S COOKIES AND CREAM", basePrice: 110, description: "Cookies & Cream 40g", image: ChocolateImg },
  { id: 84, name: "TRUFFE SELECTION CHOCOLATES BOX", basePrice: 150, description: "Truffe Selection 250g", image: ChocolateImg },
  { id: 85, name: "BREAK CHOCOLATE", basePrice: 60, description: "Break Chocolate 25g", image: ChocolateImg },
  { id: 86, name: "NANI PISTACHIO NOUGAT", basePrice: 59, description: "Pistachio Nougat 40g", image: ChocolateImg },
  { id: 87, name: "NANI ALMOND CARAMEL", basePrice: 59, description: "Almond Caramel 40g", image: ChocolateImg },
  { id: 88, name: "HISS CRISPY WAFER", basePrice: 25, description: "Crispy Wafer 21g", image: ChocolateImg },
  { id: 89, name: "MALTESERS", basePrice: 140, description: "Maltesers 37g", image: ChocolateImg },
  { id: 90, name: "LOACKER CLASIC NAPOLITANER", basePrice: 130, description: "Loacker 45g", image: ChocolateImg },
  { id: 91, name: "M&M CRISPY", basePrice: 130, description: "M&M Crispy 36g", image: ChocolateImg },
  { id: 92, name: "M&M PEANUT", basePrice: 130, description: "M&M Peanut 45g", image: ChocolateImg },
  { id: 93, name: "M&M CHOCOLATE", basePrice: 130, description: "M&M Chocolate 45g", image: ChocolateImg },
  { id: 94, name: "MILKA OREO", basePrice: 249, description: "Milka Oreo 90g", image: ChocolateImg },
  { id: 95, name: "MILKA STRAWBERRY", basePrice: 240, description: "Milka Strawberry 90g", image: ChocolateImg },
  { id: 96, name: "MILKA ALPINE MILK", basePrice: 240, description: "Milka Alpine 98g", image: ChocolateImg },
  { id: 97, name: "MILKA BUBBLY", basePrice: 249, description: "Milka Bubbly 90g", image: ChocolateImg },
  { id: 98, name: "MILKA CARAMEL", basePrice: 240, description: "Milka Caramel 95g", image: ChocolateImg },
  { id: 99, name: "CADBURY DAIRY MILK HAZELNUT", basePrice: 420, description: "Hazelnut 130g", image: ChocolateImg },
  { id: 100, name: "CADBURY BLACK FOREST", basePrice: 420, description: "Black Forest 130g", image: ChocolateImg },
  { id: 101, name: "CADBURY MILK CHOCOLATE", basePrice: 420, description: "Milk Chocolate 135g", image: ChocolateImg },
  { id: 102, name: "DAIRY MILK ROAST ALMOND", basePrice: 420, description: "Roast Almond 130g", image: ChocolateImg },
  { id: 103, name: "CADBURY BUBBLY", basePrice: 290, description: "Bubbly 87g", image: ChocolateImg },
  { id: 104, name: "RAFFAELLO", basePrice: 160, description: "Raffaello 30g", image: ChocolateImg },
  { id: 105, name: "BOUNTY BAR", basePrice: 101, description: "Bounty 57g", image: ChocolateImg },
  { id: 106, name: "KOPIKO CAPPUCCINO CHOCOLATE", basePrice: 499, description: "Kopiko Cappuccino 400g", image: ChocolateImg },
  { id: 107, name: "KOPIKO COFFEE CHOCOLATE", basePrice: 499, description: "Kopiko Coffee 400g", image: ChocolateImg },
  { id: 108, name: "LEXUS COCONUT CREAM CHOCOLATE", basePrice: 699, description: "Coconut Cream 800g", image: ChocolateImg },
  { id: 109, name: "LEXUS PEANUT CREAM CHOCOLATE", basePrice: 699, description: "Peanut Cream 800g", image: ChocolateImg },
  { id: 110, name: "SNICKERS MINIS PACKET", basePrice: 2000, description: "Snickers Minis 500g", image: ChocolateImg },
  { id: 111, name: "MARS MINIS PACKET", basePrice: 1299, description: "Mars Minis 500g", image: ChocolateImg },
  { id: 112, name: "CELEBRATION TRAVEL RETAIL", basePrice: 1699, description: "Celebration 450g", image: ChocolateImg },
  { id: 113, name: "KINDER BUENO MINI", basePrice: 1499, description: "Kinder Bueno Mini 400g", image: ChocolateImg },
  { id: 114, name: "LADIO CAMEL CHOCOLATE DATES", basePrice: 750, description: "Camel Dates 500g", image: ChocolateImg },
  { id: 115, name: "TWIX MINIS", basePrice: 1299, description: "Twix Minis 500g", image: ChocolateImg },
  { id: 116, name: "SAPPHIRE ALMONDS ASSORTMENT", basePrice: 500, description: "Almonds Mix 175g", image: ChocolateImg },
  { id: 117, name: "SAPPHIRE ALMOND 175G", basePrice: 500, description: "Almond 175g", image: ChocolateImg },
  { id: 118, name: "SAPPHIRE ALMOND 350G", basePrice: 500, description: "Almond 350g", image: ChocolateImg },
  { id: 119, name: "SAPPHIRE ALMOND 90G", basePrice: 275, description: "Almond 90g", image: ChocolateImg },
  { id: 120, name: "NESTLE QUALITY STREET", basePrice: 1900, description: "Quality Street 900g", image: ChocolateImg },
  { id: 121, name: "SAPPHIRE ALMOND HEART SHAPED", basePrice: 475, description: "Heart Shaped 160g", image: ChocolateImg },
];

const features = [
  { icon: Package, title: "Premium Quality", description: "Handcrafted with finest ingredients" },
  { icon: Truck, title: "Fast Delivery", description: "Delivered fresh to your doorstep" },
  { icon: Shield, title: "100% Authentic", description: "Guaranteed original products" },
  { icon: Award, title: "Award Winning", description: "Recognized for excellence" },
];

const Chocolate = () => {
  const [selectedGrams, setSelectedGrams] = useState({});
  const [favorites, setFavorites] = useState(new Set());
  const { addItem } = useCart();

  const toggleFavorite = (productId) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const setGramsFor = (productId, grams) => {
    setSelectedGrams((prev) => ({ ...prev, [productId]: grams }));
  };

  const getPrice = (product, grams) => {
    const g = grams || 100;
    const raw = product.basePrice * (g / 100);
    return Math.round(raw);
  };

  const contactWhatsApp = (productId) => {
    const product = chocolateProducts.find((p) => p.id === productId);
    const grams = selectedGrams[productId] || 100;
    const price = getPrice(product, grams);
    const msg = `R.A Traders enquiry from website.\n\nI'm interested in ${product.name} - ${grams}g (Total: ₹${price}). Please assist with ordering.`;
    const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/30 to-white dark:from-slate-900 dark:to-slate-800">
      <Navbar />
      {/* Hero Section with Parallax Effect */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <img src="/hero-chocolates.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
        
        <div className="relative h-full flex items-center justify-center px-4">
          <div className="text-center text-white max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6 border border-white/20">
              <Award className="h-4 w-4 text-amber-300" />
              <span className="text-sm font-medium">Premium Artisan Chocolates</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-200 via-orange-200 to-amber-200 bg-clip-text text-transparent">
              Indulge in Pure Bliss
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Experience the finest handcrafted chocolates made with premium ingredients and passion
            </p>
            <Button 
              size="lg" 
              className="bg-white text-amber-900 hover:bg-amber-50 shadow-2xl hover:shadow-amber-500/20 transition-all duration-300 rounded-full px-8 text-lg font-semibold group"
            >
              Explore Collection
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 text-6xl opacity-20 animate-pulse">🍫</div>
        <div className="absolute bottom-20 right-20 text-5xl opacity-20 animate-pulse delay-300">🍬</div>
        <div className="absolute top-1/2 right-10 text-4xl opacity-20 animate-pulse delay-700">🎁</div>
      </section>

      {/* Features Section */}
      <section className="py-12 px-4 -mt-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-200 dark:border-slate-700"
                >
                  <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl p-3 w-fit mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-1 text-sm md:text-base">
                    {feature.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Gallery */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-900 to-orange-900 dark:from-amber-400 dark:to-orange-400 bg-clip-text text-transparent">
            Our Chocolate Collection
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Discover our curated selection of premium chocolates, each crafted with love and the finest ingredients
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {chocolateProducts.map((product) => (
            <Card 
              key={product.id} 
              className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 border-transparent hover:border-amber-200 dark:hover:border-amber-700 relative"
            >
              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-4 right-4 z-10 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full p-2 hover:scale-110 transition-all duration-300 shadow-lg"
              >
                <Heart 
                  className={`h-5 w-5 transition-all duration-300 ${
                    favorites.has(product.id) 
                      ? "fill-red-500 text-red-500" 
                      : "text-slate-400 hover:text-red-500"
                  }`}
                />
              </button>

              <div className="aspect-square overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-700 dark:to-slate-600 relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.1)_0%,_transparent_70%)]"></div>
                <div className="w-full h-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 relative z-10">
                  {product.image ? (
                    <img src={product.image} alt={product.name} className="max-w-3/4 max-h-3/4 object-contain" />
                  ) : (
                    <div className="text-8xl">🍫</div>
                  )}
                </div>
              </div>

              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1 text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                      {product.description}
                    </p>
                    <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-semibold px-2 py-1 rounded-full">
                      Select size below
                    </span>
                  </div>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                    ₹{getPrice(product, selectedGrams[product.id] || 100)}
                  </span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    /{(selectedGrams[product.id] || 100) >= 1000 ? `${(selectedGrams[product.id] || 100)/1000}kg` : `${selectedGrams[product.id] || 100}g`}
                  </span>
                </div>
              </CardContent>

              <CardFooter className="p-5 pt-0 flex flex-col gap-3">
                <div className="flex items-center gap-2 w-full flex-wrap">
                  {[100,200,250,500,1000].map((g) => {
                    const isSelected = (selectedGrams[product.id] || 100) === g;
                    return (
                      <Button
                        key={g}
                        variant={isSelected ? undefined : "outline"}
                        onClick={() => setGramsFor(product.id, g)}
                        className={`h-10 px-3 rounded-full text-sm font-semibold ${
                          isSelected ? "bg-amber-600 text-white" : ""
                        }`}
                      >
                        {g >= 1000 ? `${g/1000}kg` : `${g}g`}
                      </Button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row gap-2 w-full">
                  <Button
                    variant="outline"
                    className="w-full rounded-full font-semibold border-amber-600 text-amber-700 hover:bg-amber-50 dark:hover:bg-amber-900/20"
                    onClick={() => {
                      const grams = selectedGrams[product.id] || 100;
                      const price = getPrice(product, grams);
                      addItem({
                        id: `chocolate-${product.id}-${grams}`,
                        name: product.name,
                        details: grams >= 1000 ? `${grams/1000}kg` : `${grams}g`,
                        quantity: 1,
                        pricePerUnit: price,
                      });
                    }}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>

                <Button
                  onClick={() => contactWhatsApp(product.id)}
                  className="w-full rounded-full font-semibold bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Contact WhatsApp
                </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 rounded-3xl p-12 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Sweet Gifts for Every Occasion
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Perfect for celebrations, thank you gifts, or just to brighten someone's day
              </p>
              <Button 
                size="lg"
                className="bg-white text-amber-900 hover:bg-amber-50 shadow-xl rounded-full px-8 text-lg font-semibold"
              >
                Shop Gift Sets
              </Button>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
};

export default Chocolate;