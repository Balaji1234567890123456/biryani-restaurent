import Hero from '../Hero';

export default function HeroExample() {
  return (
    <Hero 
      onOrderNow={() => console.log('Order Now clicked')}
      onViewMenu={() => console.log('View Menu clicked')}
    />
  );
}