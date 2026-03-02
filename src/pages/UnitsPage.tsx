import { useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';
import washroomImg from '@/assets/washroom.jpg';
import homeImg from '@/assets/2_home.webp';
import kitchenImg from '@/assets/kitchen.jpg';
import img1677 from '@/assets/IMG_1677.jpg';
import img1677_1 from '@/assets/IMG_1677 (1).jpg';
import img1679 from '@/assets/IMG_1679.jpg';
import img08b3 from '@/assets/08b3a2ed-d26f-4890-8fdc-bffb02f25a5a.jpg';
import img1678_1 from '@/assets/IMG_1678 (1).jpg';
import img1680 from '@/assets/IMG_1680.jpg';

export default function UnitsPage() {
  useEffect(() => {
    document.title = 'Available Units - Patel Properties Rental Homes Dalton GA';
  }, []);

  const properties = [
    {
      address: '526 Whitener Dr, Dalton, GA',
      units: 6,
      bedrooms: 2,
      bathrooms: 1.5,
      description: 'Spacious 2-bedroom units with 1.5 bathrooms. Modern amenities and convenient location near shopping and schools.',
      images: [
        washroomImg,
        homeImg,
        kitchenImg,
        img1678_1,
        img1677_1,
        img1679,
      ],
    },
    {
      address: '436 Whitener Dr, Dalton, GA',
      units: 6,
      bedrooms: 2,
      bathrooms: 1,
      description: 'Comfortable 2-bedroom units with 1 bathroom. Well-maintained property in a quiet neighborhood with easy access to downtown.',
      images: [
        washroomImg,
        homeImg,
        kitchenImg,
        img1680,
        img1677_1,
        img1679,
        img1678_1,
        img08b3,
      ],
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Available Rental Units</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our quality 2-bedroom rental properties in Dalton, GA. Contact us to schedule a showing or check availability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {properties.map((property) => (
            <PropertyCard key={property.address} {...property} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            All units are subject to availability. Contact us for current openings and to schedule a tour.
          </p>
        </div>
      </div>
    </div>
  );
}
