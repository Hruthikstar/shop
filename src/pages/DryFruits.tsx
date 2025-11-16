import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Phone, Crown, ChevronRight, ShoppingCart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import MixedImg from "@/assets/mixed.png";

const dryFruits = [
  { id: 1, name: "DRY FIG MEDIUM", basePrice: 260, description: "Dry Fig Medium", image: MixedImg },
  { id: 2, name: "DRY FIG FRUIT", basePrice: 270, description: "Dry Fig Fruit", image: MixedImg },
  { id: 3, name: "GOLDEN RAISINS", basePrice: 130, description: "Golden Raisins", image: MixedImg },
  { id: 4, name: "MONAKKA RAISINS", basePrice: 120, description: "Monakka Raisins", image: MixedImg },
  { id: 5, name: "GOLDEN RAISINS JUMBO", basePrice: 145, description: "Golden Raisins Jumbo", image: MixedImg },
  { id: 6, name: "RAISINS BLACK", basePrice: 70, description: "Raisins Black", image: MixedImg },
  { id: 7, name: "DRY FRUITS MIX DICE", basePrice: 130, description: "Dry Fruits Mix Dice", image: MixedImg },
  { id: 8, name: "DRY FRUITS PINEAPPLE", basePrice: 130, description: "Dry Fruits Pineapple", image: MixedImg },
  { id: 9, name: "DRY FRUITS MANGO", basePrice: 130, description: "Dry Fruits Mango", image: MixedImg },
  { id: 10, name: "DRY FRUITS MIX SLICE", basePrice: 130, description: "Dry Fruits Mix Slice", image: MixedImg },
  { id: 11, name: "DRY FRUITS PAPAYA", basePrice: 130, description: "Dry Fruits Papaya", image: MixedImg },
  { id: 12, name: "DRY FRUITS CANTALOUPE", basePrice: 130, description: "Dry Fruits Cantaloupe", image: MixedImg },
  { id: 13, name: "DRY FRUITS POMELO", basePrice: 130, description: "Dry Fruits Pomelo", image: MixedImg },
  { id: 14, name: "DRY FRUITS KIWI", basePrice: 130, description: "Dry Fruits Kiwi", image: MixedImg },
  { id: 15, name: "DRY FRUITS GINGER", basePrice: 130, description: "Dry Fruits Ginger", image: MixedImg },
  { id: 16, name: "BLUE BERRY", basePrice: 216, description: "Blue Berry", image: MixedImg },
  { id: 17, name: "CANEBERRY", basePrice: 74, description: "Caneberry", image: MixedImg },
  { id: 18, name: "DRY PLUM", basePrice: 105, description: "Dry Plum", image: MixedImg },
  { id: 19, name: "PREMIUM DRY CHERRY", basePrice: 130, description: "Premium Dry Cherry", image: MixedImg },
  { id: 20, name: "SUGAR AMLA", basePrice: 40, description: "Sugar Amla", image: MixedImg },
  { id: 21, name: "DRY CHERRIES PSEL", basePrice: 125, description: "Dry Cherries Psel", image: MixedImg },
];

const DryFruits = () => {
  const [selectedGrams, setSelectedGrams] = useState<Record<number, number>>({});
  const [favorites, setFavorites] = useState(new Set<number>());
  const { addItem } = useCart();

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) next.delete(productId);
      else next.add(productId);
      return next;
    });
  };

  const setGramsFor = (productId: number, grams: number) => {
    setSelectedGrams((prev) => ({ ...prev, [productId]: grams }));
  };

  const getPrice = (product: { basePrice: number }, grams?: number) => {
    const g = grams || 100;
    return Math.round(product.basePrice * (g / 100));
  };

  const contactWhatsApp = (productId: number) => {
    const product = dryFruits.find((p) => p.id === productId);
    if (!product) return;
    const grams = selectedGrams[productId] || 100;
    const price = getPrice(product, grams);
    const msg = `R.A Traders enquiry from website.\n\nI'm interested in ${product.name} - ${grams}g (Total: ₹${price}). Please assist with ordering.`;
    const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-white to-white dark:from-slate-900">
      <Navbar />
      {/* Hero Section */}
<section className="relative h-[500px] md:h-[600px] overflow-hidden">
  <img src="/hero-dryfruits.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>

  <div className="relative h-full flex items-center justify-center px-4">
    <div className="text-center text-white max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6 border border-white/20">
        
        <span className="text-sm font-medium">Healthy & Premium Dry Fruits</span>
      </div>
      <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-200 via-orange-200 to-amber-200 bg-clip-text text-transparent">
        Nature’s Pure Goodness
      </h1>
      <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
        Explore our handpicked collection of premium dry fruits, nuts, and healthy snacks — pure, fresh, and delicious!
      </p>
      <Button 
        size="lg" 
        className="bg-white text-amber-900 hover:bg-amber-50 shadow-2xl hover:shadow-amber-500/20 transition-all duration-300 rounded-full px-8 text-lg font-semibold group"
      >
        Shop Now
        <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
      </Button>
    </div>
  </div>

  {/* Floating Elements */}
  <div className="absolute top-20 left-10 text-6xl opacity-20 animate-pulse">🥜</div>
  <div className="absolute bottom-20 right-20 text-5xl opacity-20 animate-pulse delay-300">🌰</div>
  <div className="absolute top-1/2 right-10 text-4xl opacity-20 animate-pulse delay-700">🍇</div>
</section>


      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-100 rounded-full px-4 py-2 mb-6">
            <Crown className="h-4 w-4 text-yellow-600" />
            <span className="text-sm font-medium">Dry Fruits Collection</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Premium Dry Fruits</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Choose grams and contact us on WhatsApp to order.</p>
        </div>
      </section>

      <section className="py-8 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dryFruits.map((product) => (
            <Card key={product.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 border-transparent hover:border-yellow-200 relative">
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-4 right-4 z-10 bg-white/90 rounded-full p-2 hover:scale-110 transition-all duration-300 shadow-lg"
              >
                <Heart
                  className={`h-5 w-5 transition-all duration-300 ${favorites.has(product.id) ? 'fill-red-500 text-red-500' : 'text-slate-400 hover:text-red-500'}`}
                />
              </button>

              <div className="aspect-square overflow-hidden bg-gradient-to-br from-yellow-50 to-white relative">
                {product.image ? (
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 relative z-10" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl">🥭</div>
                )}
              </div>

              <CardContent className="p-5">
                <h3 className="font-bold text-lg mb-1 text-slate-900 group-hover:text-yellow-600 transition-colors">{product.name}</h3>
                <p className="text-sm text-slate-600 mb-3">{product.description}</p>

                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold">₹{getPrice(product, selectedGrams[product.id] || 100)}</span>
                  <span className="text-sm text-slate-500">/{(selectedGrams[product.id] || 100) >= 1000 ? `${(selectedGrams[product.id] || 100)/1000}kg` : `${selectedGrams[product.id] || 100}g`}</span>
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
                        className={`h-10 px-3 rounded-full text-sm font-semibold ${isSelected ? 'bg-yellow-600 text-white' : ''}`}
                      >
                        {g >= 1000 ? `${g/1000}kg` : `${g}g`}
                      </Button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row gap-2 w-full">
                  <Button
                    variant="outline"
                    className="w-full rounded-full font-semibold border-yellow-600 text-yellow-700 hover:bg-yellow-50"
                    onClick={() => {
                      const grams = selectedGrams[product.id] || 100;
                      const price = getPrice(product, grams);
                      addItem({
                        id: `dryfruits-${product.id}-${grams}`,
                        name: product.name,
                        details: grams >= 1000 ? `${grams/1000}kg` : `${grams}g`,
                        quantity: 1,
                        pricePerUnit: price,
                      });
                    }}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                  </Button>

                <Button onClick={() => contactWhatsApp(product.id)} className="w-full rounded-full font-semibold bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
                  <Phone className="mr-2 h-4 w-4" /> Contact WhatsApp
                </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DryFruits;
