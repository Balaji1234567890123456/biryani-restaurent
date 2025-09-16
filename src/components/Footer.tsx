import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Star } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-lg">S</span>
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl" data-testid="text-footer-logo">Saffron Palace</h3>
                <p className="text-xs text-muted-foreground">Authentic Biryani</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground" data-testid="text-footer-description">
              Bringing you the authentic taste of traditional biryani with fresh ingredients, 
              aromatic spices, and recipes passed down through generations.
            </p>
            <div className="flex items-center space-x-1">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm font-medium ml-2" data-testid="text-footer-rating">4.9/5</span>
              <span className="text-xs text-muted-foreground">from 500+ reviews</span>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg" data-testid="text-contact-title">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="w-4 h-4 text-primary" />
                <span data-testid="text-footer-phone">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="w-4 h-4 text-primary" />
                <span data-testid="text-footer-email">orders@saffronpalace.com</span>
              </div>
              <div className="flex items-start space-x-3 text-sm">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <div>
                  <p data-testid="text-footer-address">123 Spice Street</p>
                  <p className="text-muted-foreground">Downtown, NY 10001</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hours & Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg" data-testid="text-hours-title">Business Hours</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Mon - Thu</span>
                <span className="text-muted-foreground" data-testid="text-weekday-hours">11:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Fri - Sat</span>
                <span className="text-muted-foreground" data-testid="text-weekend-hours">11:00 AM - 11:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-muted-foreground" data-testid="text-sunday-hours">12:00 PM - 9:00 PM</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Clock className="w-4 h-4 text-green-500" />
              <Badge variant="secondary" data-testid="badge-status">Open Now</Badge>
            </div>
          </div>

          {/* Social & Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg" data-testid="text-social-title">Connect With Us</h4>
            <div className="flex space-x-2">
              <Button variant="outline" size="icon" data-testid="button-facebook">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" data-testid="button-instagram">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" data-testid="button-twitter">
                <Twitter className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Special Offers</p>
              <p className="text-xs text-muted-foreground" data-testid="text-newsletter-desc">
                Get exclusive deals and updates on new menu items!
              </p>
              <Button className="w-full" data-testid="button-newsletter">
                Subscribe to Newsletter
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span data-testid="text-copyright">© 2024 Saffron Palace. All rights reserved.</span>
            <Button variant="ghost" className="h-auto p-0 text-sm" data-testid="link-privacy">
              Privacy Policy
            </Button>
            <Button variant="ghost" className="h-auto p-0 text-sm" data-testid="link-terms">
              Terms of Service
            </Button>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge variant="secondary" data-testid="badge-delivery">
              Free Delivery over $25
            </Badge>
            <Badge variant="secondary" data-testid="badge-time">
              30-45 min delivery
            </Badge>
          </div>
        </div>
      </div>
    </footer>
  );
}