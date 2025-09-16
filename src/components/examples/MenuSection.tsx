import MenuSection from '../MenuSection';

export default function MenuSectionExample() {
  return (
    <MenuSection 
      onAddToCart={(id, quantity) => console.log(`Added ${quantity} x ${id} to cart`)}
    />
  );
}