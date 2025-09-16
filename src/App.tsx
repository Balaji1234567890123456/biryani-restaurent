import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import NotFound from "@/pages/not-found";
import chickenBiryaniImg from "@assets/generated_images/Chicken_biryani_clay_pot_3f2deba1.png";
import muttonBiryaniImg from "@assets/generated_images/Mutton_biryani_plate_4218d167.png";
import vegetableBiryaniImg from "@assets/generated_images/Vegetable_biryani_bowl_a8bf489d.png";
import fishBiryaniImg from "@assets/generated_images/Fish_biryani_banana_leaf_19a1ac1b.png";
import prawnBiryaniImg from "@assets/generated_images/Prawn_biryani_terracotta_0c8d9d8a.png";

// todo: remove mock cart items
interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (id: string, quantity: number) => {
    const menuItems = [
      {
        id: "chicken-biryani",
        name: "Chicken Biryani",
        price: 16.99,
        image: chickenBiryaniImg
      },
      {
        id: "mutton-biryani",
        name: "Mutton Biryani",
        price: 19.99,
        image: muttonBiryaniImg
      },
      {
        id: "vegetable-biryani",
        name: "Vegetable Biryani",
        price: 14.99,
        image: vegetableBiryaniImg
      },
      {
        id: "fish-biryani",
        name: "Fish Biryani",
        price: 18.99,
        image: fishBiryaniImg
      },
      {
        id: "prawn-biryani",
        name: "Prawn Biryani",
        price: 21.99,
        image: prawnBiryaniImg
      }
    ];

    const menuItem = menuItems.find(item => item.id === id);
    if (!menuItem) return;

    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === id);
      if (existingItem) {
        return prev.map(item =>
          item.id === id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, {
        ...menuItem,
        quantity
      }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    console.log('Proceeding to checkout with items:', cartItems);
    // todo: implement checkout flow
  };

  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu-section');
    menuSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <Hero 
        onOrderNow={scrollToMenu}
        onViewMenu={scrollToMenu}
      />
      
      <div id="menu-section">
        <MenuSection onAddToCart={handleAddToCart} />
      </div>
      
      <Footer />
      
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* Floating Theme Toggle */}
      <div className="fixed bottom-6 right-6 z-40">
        <ThemeToggle />
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
