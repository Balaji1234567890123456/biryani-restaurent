import MenuCard from '../MenuCard';
import chickenBiryaniImage from '@assets/generated_images/Chicken_biryani_clay_pot_3f2deba1.png';

export default function MenuCardExample() {
  return (
    <div className="max-w-sm">
      <MenuCard 
        id="chicken-biryani"
        name="Chicken Biryani"
        description="Aromatic basmati rice cooked with tender chicken pieces, saffron, and traditional spices. Served with raita and pickles."
        price={16.99}
        originalPrice={19.99}
        image={chickenBiryaniImage}
        rating={4.8}
        reviewCount={156}
        isVegetarian={false}
        isSpicy={true}
        servingSize="Serves 1-2"
        onAddToCart={(id, quantity) => console.log(`Added ${quantity} x ${id} to cart`)}
      />
    </div>
  );
}