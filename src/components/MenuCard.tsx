import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Minus, Star, Leaf } from "lucide-react";

interface MenuCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating?: number;
  reviewCount?: number;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  servingSize?: string;
  onAddToCart?: (id: string, quantity: number) => void;
}

export default function MenuCard({
  id,
  name,
  description,
  price,
  originalPrice,
  image,
  rating = 4.5,
  reviewCount = 120,
  isVegetarian = false,
  isSpicy = false,
  servingSize = "Serves 1-2",
  onAddToCart
}: MenuCardProps) {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (change: number) => {
    const newQuantity = Math.max(1, quantity + change);
    setQuantity(newQuantity);
  };

  const handleAddToCart = () => {
    onAddToCart?.(id, quantity);
    console.log(`Added ${quantity} x ${name} to cart`);
  };

  return (
    <Card className="group hover-elevate overflow-hidden" data-testid={`card-menu-${id}`}>
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          data-testid={`img-menu-${id}`}
        />
        
        {/* Badges on Image */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isVegetarian && (
            <Badge className="bg-green-500/90 text-white" data-testid={`badge-vegetarian-${id}`}>
              <Leaf className="w-3 h-3 mr-1" />
              Veg
            </Badge>
          )}
          {originalPrice && originalPrice > price && (
            <Badge className="bg-destructive/90 text-destructive-foreground" data-testid={`badge-discount-${id}`}>
              Save ${(originalPrice - price).toFixed(2)}
            </Badge>
          )}
        </div>

        {/* Spicy Indicator */}
        {isSpicy && (
          <div className="absolute top-3 right-3">
            <Badge variant="destructive" className="text-xs" data-testid={`badge-spicy-${id}`}>
              🌶️ Spicy
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        {/* Rating and Reviews */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium" data-testid={`text-rating-${id}`}>{rating}</span>
            <span className="text-xs text-muted-foreground" data-testid={`text-reviews-${id}`}>({reviewCount})</span>
          </div>
          <Badge variant="secondary" className="text-xs" data-testid={`text-serving-${id}`}>
            {servingSize}
          </Badge>
        </div>

        {/* Name and Description */}
        <h3 className="font-semibold text-lg mb-2" data-testid={`text-name-${id}`}>{name}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2" data-testid={`text-description-${id}`}>
          {description}
        </p>

        {/* Price */}
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-2xl font-bold text-primary" data-testid={`text-price-${id}`}>
            ${price.toFixed(2)}
          </span>
          {originalPrice && originalPrice > price && (
            <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${id}`}>
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Quantity and Add to Cart */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleQuantityChange(-1)}
              disabled={quantity <= 1}
              data-testid={`button-decrease-${id}`}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="font-medium w-8 text-center" data-testid={`text-quantity-${id}`}>
              {quantity}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleQuantityChange(1)}
              data-testid={`button-increase-${id}`}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          
          <Button 
            onClick={handleAddToCart}
            className="flex-1 ml-4"
            data-testid={`button-add-cart-${id}`}
          >
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}