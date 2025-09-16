import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import MenuCard from "./MenuCard";
import { Filter } from "lucide-react";
import chickenBiryaniImg from "@assets/generated_images/Chicken_biryani_clay_pot_3f2deba1.png";
import muttonBiryaniImg from "@assets/generated_images/Mutton_biryani_plate_4218d167.png";
import vegetableBiryaniImg from "@assets/generated_images/Vegetable_biryani_bowl_a8bf489d.png";
import fishBiryaniImg from "@assets/generated_images/Fish_biryani_banana_leaf_19a1ac1b.png";
import prawnBiryaniImg from "@assets/generated_images/Prawn_biryani_terracotta_0c8d9d8a.png";

// todo: remove mock data
const mockMenuItems = [
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    description: "Aromatic basmati rice cooked with tender chicken pieces, saffron, and traditional spices. Served with raita and pickles.",
    price: 16.99,
    originalPrice: 19.99,
    image: chickenBiryaniImg,
    category: "chicken",
    isVegetarian: false,
    isSpicy: true,
    rating: 4.8,
    reviewCount: 156
  },
  {
    id: "mutton-biryani",
    name: "Mutton Biryani",
    description: "Premium mutton pieces slow-cooked with fragrant basmati rice and aromatic spices. A royal feast for meat lovers.",
    price: 19.99,
    image: muttonBiryaniImg,
    category: "mutton",
    isVegetarian: false,
    isSpicy: true,
    rating: 4.9,
    reviewCount: 89
  },
  {
    id: "vegetable-biryani",
    name: "Vegetable Biryani",
    description: "Fresh seasonal vegetables and paneer cooked with basmati rice, cashews, and aromatic spices. Perfect for vegetarians.",
    price: 14.99,
    image: vegetableBiryaniImg,
    category: "vegetarian",
    isVegetarian: true,
    isSpicy: false,
    rating: 4.6,
    reviewCount: 203
  },
  {
    id: "fish-biryani",
    name: "Fish Biryani",
    description: "Fresh fish marinated in coastal spices and cooked with basmati rice. A coastal delicacy served on banana leaf.",
    price: 18.99,
    image: fishBiryaniImg,
    category: "seafood",
    isVegetarian: false,
    isSpicy: true,
    rating: 4.7,
    reviewCount: 67
  },
  {
    id: "prawn-biryani",
    name: "Prawn Biryani",
    description: "Succulent prawns cooked with coconut and spices, layered with basmati rice. A South Indian specialty.",
    price: 21.99,
    image: prawnBiryaniImg,
    category: "seafood",
    isVegetarian: false,
    isSpicy: true,
    rating: 4.8,
    reviewCount: 45
  }
];

const categories = [
  { id: "all", label: "All", count: mockMenuItems.length },
  { id: "chicken", label: "Chicken", count: mockMenuItems.filter(item => item.category === "chicken").length },
  { id: "mutton", label: "Mutton", count: mockMenuItems.filter(item => item.category === "mutton").length },
  { id: "vegetarian", label: "Vegetarian", count: mockMenuItems.filter(item => item.category === "vegetarian").length },
  { id: "seafood", label: "Seafood", count: mockMenuItems.filter(item => item.category === "seafood").length }
];

interface MenuSectionProps {
  onAddToCart?: (id: string, quantity: number) => void;
}

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showVegOnly, setShowVegOnly] = useState(false);

  const filteredItems = mockMenuItems.filter(item => {
    const categoryMatch = activeCategory === "all" || item.category === activeCategory;
    const vegMatch = !showVegOnly || item.isVegetarian;
    return categoryMatch && vegMatch;
  });

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4" data-testid="badge-menu-section">Our Menu</Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4" data-testid="text-menu-title">
            Authentic Biryani Collection
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-menu-subtitle">
            Discover our carefully crafted biryani varieties, each made with premium ingredients 
            and traditional cooking methods passed down through generations.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  onClick={() => setActiveCategory(category.id)}
                  className="flex items-center gap-2"
                  data-testid={`button-category-${category.id}`}
                >
                  {category.label}
                  <Badge variant="secondary" className="ml-1">
                    {category.count}
                  </Badge>
                </Button>
              ))}
            </div>

            {/* Additional Filters */}
            <div className="flex items-center gap-2">
              <Button
                variant={showVegOnly ? "default" : "outline"}
                onClick={() => setShowVegOnly(!showVegOnly)}
                className="flex items-center gap-2"
                data-testid="button-veg-filter"
              >
                <Filter className="w-4 h-4" />
                Vegetarian Only
              </Button>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-sm text-muted-foreground" data-testid="text-results-count">
            Showing {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <MenuCard
              key={item.id}
              id={item.id}
              name={item.name}
              description={item.description}
              price={item.price}
              originalPrice={item.originalPrice}
              image={item.image}
              rating={item.rating}
              reviewCount={item.reviewCount}
              isVegetarian={item.isVegetarian}
              isSpicy={item.isSpicy}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4" data-testid="text-no-results">
              No items found matching your criteria.
            </p>
            <Button onClick={() => {
              setActiveCategory("all");
              setShowVegOnly(false);
            }} data-testid="button-clear-filters">
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}