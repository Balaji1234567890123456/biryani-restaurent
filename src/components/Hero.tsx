import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Truck, Star } from "lucide-react";
import heroImage from "@assets/generated_images/Biryani_kitchen_preparation_5475275b.png";

interface HeroProps {
  onOrderNow?: () => void;
  onViewMenu?: () => void;
}

export default function Hero({ onOrderNow, onViewMenu }: HeroProps) {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image with Dark Wash */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-2xl">
          {/* Badge */}
          <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30" data-testid="badge-featured">
            Authentic Traditional Recipe
          </Badge>
          
          {/* Main Headline */}
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
            Aromatic Biryani
            <span className="block text-primary">Delivered Fresh</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl text-gray-200 mb-8 leading-relaxed" data-testid="text-hero-subtitle">
            Experience the authentic flavors of traditional biryani made with premium basmati rice, 
            aromatic spices, and the finest ingredients. Cooked to perfection and delivered hot to your doorstep.
          </p>
          
          {/* Features */}
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center space-x-2 text-gray-200">
              <Clock className="w-5 h-5 text-primary" />
              <span className="text-sm" data-testid="text-delivery-time">30-45 min delivery</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-200">
              <Truck className="w-5 h-5 text-primary" />
              <span className="text-sm" data-testid="text-free-delivery">Free delivery over $25</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-200">
              <Star className="w-5 h-5 text-primary" />
              <span className="text-sm" data-testid="text-rating">4.9/5 customer rating</span>
            </div>
          </div>
          
          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="text-lg px-8 py-3 bg-primary hover:bg-primary/90"
              onClick={onOrderNow}
              data-testid="button-order-now"
            >
              Order Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-3 border-white/20 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
              onClick={onViewMenu}
              data-testid="button-view-menu"
            >
              View Menu
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background/50 to-transparent" />
    </section>
  );
}