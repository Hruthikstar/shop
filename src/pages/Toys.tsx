import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart, Star, Package, Truck, Shield, Award, Plus, Minus, ChevronRight, Gift, Sparkles, Smile } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const toysProducts = [
  { 
    id: 1, 
    name: "DINO CAR TOYS", 
    price: 250, 
    rating: 4.9,
    reviews: 245,
    description: "Fun dinosaur car toy",
    badge: "Best Seller",
    age: "3+ years",
    emoji: "🦕"
  },
  { 
    id: 2, 
    name: "RACE CAR TOY CANDY", 
    price: 215, 
    rating: 4.8,
    reviews: 198,
    description: "Race car with candy surprise (3g)",
    age: "4+ years",
    emoji: "🏎️"
  },
  { 
    id: 3, 
    name: "BIRD MERRY-GO-ROUND", 
    price: 250, 
    rating: 4.7,
    reviews: 156,
    description: "Rotating bird carousel candy toy",
    badge: "Popular",
    age: "3+ years",
    emoji: "🎠"
  },
  { 
    id: 4, 
    name: "ELEPHANT FAN CANDY", 
    price: 250, 
    rating: 4.9,
    reviews: 203,
    description: "Handheld light-up elephant fan toy",
    age: "3+ years",
    emoji: "🐘"
  },
  { 
    id: 5, 
    name: "BASKETBALL SHOOTING", 
    price: 250, 
    rating: 4.8,
    reviews: 287,
    description: "Fun basketball shooting game toy",
    badge: "New",
    age: "5+ years",
    emoji: "🏀"
  },
  { 
    id: 6, 
    name: "CANDY BLOCKS", 
    price: 180, 
    rating: 4.6,
    reviews: 134,
    description: "Building blocks with candy (5g)",
    age: "4+ years",
    emoji: "🧱"
  },
  { 
    id: 7, 
    name: "CANDY DISPENSER", 
    price: 250, 
    rating: 4.7,
    reviews: 98,
    description: "Interactive candy dispenser toy (20g)",
    badge: "Premium",
    age: "3+ years",
    emoji: "🍬"
  },
  { 
    id: 8, 
    name: "TORPEDO WATER GUN", 
    price: 199, 
    rating: 4.8,
    reviews: 167,
    description: "Water gun candy toy (15g)",
    age: "5+ years",
    emoji: "💦"
  },
  { 
    id: 9, 
    name: "TURBO VENTILATOR MINI", 
    price: 250, 
    rating: 4.7,
    reviews: 145,
    description: "Mini fan candy toy (5g)",
    age: "3+ years",
    emoji: "🌀"
  },
  { 
    id: 10, 
    name: "FUNBRELLA", 
    price: 10, 
    rating: 4.5,
    reviews: 89,
    description: "Umbrella shaped candy toy",
    age: "3+ years",
    emoji: "☂️"
  },
  { 
    id: 11, 
    name: "FANTASY FAIRY PRINCESS", 
    price: 10, 
    rating: 4.8,
    reviews: 156,
    description: "Fairy princess themed candy toy",
    age: "3+ years",
    emoji: "👸"
  },
  { 
    id: 12, 
    name: "TORPEDO EGG POP", 
    price: 140, 
    rating: 4.6,
    reviews: 123,
    description: "Egg-shaped surprise toy",
    age: "4+ years",
    emoji: "🥚"
  },
  { 
    id: 13, 
    name: "CRICKET BALL CANDY", 
    price: 20, 
    rating: 4.7,
    reviews: 178,
    description: "Cricket ball shaped candy toy",
    age: "5+ years",
    emoji: "🏏"
  },
  { 
    id: 14, 
    name: "3D EYE SPINNER", 
    price: 15, 
    rating: 4.5,
    reviews: 92,
    description: "Spinning eye ball toy (8g)",
    age: "4+ years",
    emoji: "👁️"
  },
  { 
    id: 15, 
    name: "EYE BALL GUMMY", 
    price: 10, 
    rating: 4.4,
    reviews: 87,
    description: "Soft gummy eye ball candy (10g)",
    age: "3+ years",
    emoji: "👀"
  },
];

const features = [
  { icon: Gift, title: "Age Appropriate", description: "Carefully selected for each age group" },
  { icon: Truck, title: "Fast Delivery", description: "Quick and secure shipping" },
  { icon: Shield, title: "Safety Tested", description: "Meets all safety standards" },
  { icon: Award, title: "Top Quality", description: "Premium branded toys" },
];

const benefits = [
  { icon: Sparkles, title: "Learning Through Play", description: "Educational value in every toy" },
  { icon: Smile, title: "Fun & Engaging", description: "Hours of entertainment" },
  { icon: Package, title: "Durable Design", description: "Built to last long" },
];

const Toys = () => {
  // use numbers for quantities to avoid parseInt/type issues
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [favorites, setFavorites] = useState(new Set<number>());
  const [cartItems, setCartItems] = useState(new Set<number>());

  const incrementQuantity = (productId: number) => {
    setQuantities((prev) => {
      const current = prev[productId] ?? 1;
      return { ...prev, [productId]: Math.min(10, current + 1) };
    });
  };

  const decrementQuantity = (productId: number) => {
    setQuantities((prev) => {
      const current = prev[productId] ?? 1;
      return { ...prev, [productId]: Math.max(1, current - 1) };
    });
  };

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) next.delete(productId);
      else next.add(productId);
      return next;
    });
  };

  const addToCart = (productId: number) => {
    setCartItems((prev) => {
      const next = new Set(prev);
      next.add(productId);
      return next;
    });

    // temporary feedback: remove after 2s
    setTimeout(() => {
      setCartItems((prev) => {
        const next = new Set(prev);
        next.delete(productId);
        return next;
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50/30 via-pink-50/20 to-white dark:from-slate-900 dark:to-slate-800">
      <Navbar />
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-800 via-pink-700 to-rose-800">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
        
        <div className="relative h-full flex items-center justify-center px-4">
          <div className="text-center text-white max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6 border border-white/20">
              <Gift className="h-4 w-4 text-purple-300" />
              <span className="text-sm font-medium">Safe & Educational Toys</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-200 via-pink-200 to-rose-200 bg-clip-text text-transparent">
              World of Wonder
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Discover our collection of educational and fun toys that spark imagination and creativity
            </p>
            <Button 
              size="lg" 
              className="bg-white text-purple-900 hover:bg-purple-50 shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 rounded-full px-8 text-lg font-semibold group"
            >
              Explore Now
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 text-6xl opacity-20 animate-pulse">🧸</div>
        <div className="absolute bottom-20 right-20 text-5xl opacity-20 animate-pulse delay-300">🎨</div>
        <div className="absolute top-1/2 right-10 text-4xl opacity-20 animate-pulse delay-700">🎲</div>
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
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-3 w-fit mb-4">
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

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-slate-800 dark:to-slate-700">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-purple-900 to-pink-900 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              Why Choose Our Toys?
            </h2>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Our toys are designed to provide endless fun while ensuring safety and educational value.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:shadow-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-3 w-fit mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-1 text-sm md:text-base">
                    {benefit.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Toys Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Explore Our Toy Collection
            </h2>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              From action figures to educational games, find the perfect toys for every child.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {toysProducts.map((product) => (
              <Card
                key={product.id}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl border border-slate-200 dark:border-slate-700"
              >
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-4 right-4">
                    <span className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-semibold rounded-full px-3 py-1">
                      {product.badge}
                    </span>
                  </div>
                )}

                {/* Product Image and Info */}
                <div className="relative p-5">
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className={`absolute top-4 right-4 rounded-full p-2 transition-all duration-300 ${
                      favorites.has(product.id)
                        ? "bg-red-500 text-white shadow-md"
                        : "bg-white text-slate-600 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                    }`}
                  >
                    <Heart
                      className={`h-5 w-5 transition-transform duration-300 ${
                        favorites.has(product.id)
                          ? "fill-red-500 text-red-500"
                          : "text-slate-400 hover:text-red-500"
                      }`}
                    />
                  </button>

                  <div className="aspect-square overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-700 dark:to-slate-600 relative">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.1)_0%,_transparent_70%)]"></div>
                    <div className="w-full h-full flex items-center justify-center text-8xl group-hover:scale-110 transition-transform duration-500 relative z-10">
                      {product.emoji}
                    </div>
                  </div>

                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1 text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                          {product.description}
                        </p>
                        <span className="inline-block bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-semibold px-2 py-1 rounded-full">
                          {product.age}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-3 mt-3">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-purple-400 text-purple-400" />
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          {product.rating}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        ({product.reviews} reviews)
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        ₹{product.price * (quantities[product.id] ?? 1)}
                      </span>
                    </div>
                  </CardContent>

                  <CardFooter className="p-5 pt-0 flex flex-col gap-3">
                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 w-full">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => decrementQuantity(product.id)}
                        className="h-10 w-10 rounded-full hover:bg-purple-50 dark:hover:bg-purple-900/20 border-2"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 text-center">
                        <span className="text-xl font-bold text-slate-900 dark:text-white">
                          {quantities[product.id] ?? 1}
                        </span>
                      </div>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => incrementQuantity(product.id)}
                        className="h-10 w-10 rounded-full hover:bg-purple-50 dark:hover:bg-purple-900/20 border-2"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    <Button 
                      onClick={() => addToCart(product.id)}
                      disabled={cartItems.has(product.id)}
                      className={`w-full rounded-full font-semibold transition-all duration-300 ${
                        cartItems.has(product.id)
                          ? "bg-purple-500 hover:bg-purple-600"
                          : "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 hover:shadow-lg hover:shadow-purple-500/30"
                      }`}
                    >
                      {cartItems.has(product.id) ? (
                        <>Added to Cart ✓</>
                      ) : (
                        <>
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Add to Cart
                        </>
                      )}
                    </Button>
                  </CardFooter>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 rounded-3xl p-12 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
            <div className="relative z-10">
              <Gift className="h-16 w-16 mx-auto mb-4 text-purple-100" />
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Give the Gift of Joy
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Subscribe to our toy box and get new exciting toys delivered monthly
              </p>
              <Button 
                size="lg"
                className="bg-white text-purple-900 hover:bg-purple-50 shadow-xl rounded-full px-8 text-lg font-semibold"
              >
                Start Your Subscription
              </Button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Toys;