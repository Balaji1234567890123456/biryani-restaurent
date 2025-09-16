import { useState } from 'react';
import CartSidebar from '../CartSidebar';
import { Button } from '@/components/ui/button';
import chickenBiryaniImage from '@assets/generated_images/Chicken_biryani_clay_pot_3f2deba1.png';
import muttonBiryaniImage from '@assets/generated_images/Mutton_biryani_plate_4218d167.png';

export default function CartSidebarExample() {
  const [isOpen, setIsOpen] = useState(true);
  const [items, setItems] = useState([
    {
      id: 'chicken-biryani',
      name: 'Chicken Biryani',
      price: 16.99,
      quantity: 2,
      image: chickenBiryaniImage
    },
    {
      id: 'mutton-biryani', 
      name: 'Mutton Biryani',
      price: 19.99,
      quantity: 1,
      image: muttonBiryaniImage
    }
  ]);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Cart</Button>
      <CartSidebar
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
        onUpdateQuantity={(id, quantity) => {
          setItems(items.map(item => 
            item.id === id ? { ...item, quantity } : item
          ));
        }}
        onRemoveItem={(id) => {
          setItems(items.filter(item => item.id !== id));
        }}
        onCheckout={() => console.log('Checkout clicked')}
      />
    </div>
  );
}