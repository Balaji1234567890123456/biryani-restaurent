import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Menu, X, Phone, MapPin } from "lucide-react";

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
  onMenuToggle?: () => void;
}

export default function Header({ cartItemCount = 0, onCartClick, onMenuToggle }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    onMenuToggle?.();
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-lg">S</span>
            </div>
            <div>
              <h1 className="font-serif font-bold text-xl text-foreground" data-testid="text-logo">
                Saffron Palace
              </h1>
              <p className="text-xs text-muted-foreground -mt-1">Authentic Biryani</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Button variant="ghost" data-testid="link-home">Home</Button>
            <Button variant="ghost" data-testid="link-menu">Menu</Button>
            <Button variant="ghost" data-testid="link-about">About</Button>
            <Button variant="ghost" data-testid="link-contact">Contact</Button>
          </nav>

          {/* Contact Info - Desktop */}
          <div className="hidden lg:flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Phone className="w-4 h-4" />
              <span data-testid="text-phone">+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span data-testid="text-location">Downtown</span>
            </div>
          </div>

          {/* Cart and Mobile Menu */}
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              className="relative"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <Badge 
                  className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  data-testid="badge-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={handleMobileToggle}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t py-4" data-testid="nav-mobile">
            <nav className="flex flex-col space-y-2">
              <Button variant="ghost" className="justify-start" data-testid="link-home-mobile">Home</Button>
              <Button variant="ghost" className="justify-start" data-testid="link-menu-mobile">Menu</Button>
              <Button variant="ghost" className="justify-start" data-testid="link-about-mobile">About</Button>
              <Button variant="ghost" className="justify-start" data-testid="link-contact-mobile">Contact</Button>
              <div className="pt-2 mt-2 border-t">
                <div className="flex items-center space-x-2 px-4 py-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span data-testid="text-phone-mobile">+1 (555) 123-4567</span>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}