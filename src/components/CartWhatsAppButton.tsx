import { Phone } from "lucide-react";
import { useCart } from "@/context/CartContext";

const CartWhatsAppButton = () => {
  const { items, clearCart } = useCart();

  if (!items.length) return null;

  const handleOrder = () => {
    const lines = items.map((item) => {
      const lineTotal = item.pricePerUnit * item.quantity;
      const details = item.details ? ` (${item.details})` : "";
      return `- ${item.name}${details} x ${item.quantity} = ₹${lineTotal}`;
    });

    const grandTotal = items.reduce(
      (sum, item) => sum + item.pricePerUnit * item.quantity,
      0,
    );

    const msg = `R.A Traders enquiry from website.\n\nI would like to order the following items from my cart:\n\n${lines.join(
      "\n",
    )}\n\nCart total: ₹${grandTotal}. Please assist with completing my order.`;

    const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");

    // Optional: clear cart after opening WhatsApp so user sees a fresh cart next time
    // Comment this out if you prefer to keep the items
    // clearCart();
  };

  return (
    <button
      type="button"
      onClick={handleOrder}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:from-green-600 hover:to-emerald-600 hover:shadow-xl transition-all"
    >
      <Phone className="h-4 w-4" />
      Order Cart on WhatsApp ({items.length})
    </button>
  );
};

export default CartWhatsAppButton;
