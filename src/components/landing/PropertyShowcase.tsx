import PropertyCard from './PropertyCard';

const properties = [
  {
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'small house',
    address: 'Wells Estate',
    price: 'R180,000',
    type: 'House',
    bedrooms: 2,
    bathrooms: 1,
    sqft: 75,
  },
  {
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'modern house exterior',
    address: '123 Ocean View Drive, Camps Bay',
    price: 'R15,500,000',
    type: 'House',
    bedrooms: 4,
    bathrooms: 4,
    sqft: 450,
  },
  {
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'luxury apartment city',
    address: '45 Modern Way, Sandton Central',
    price: 'R8,200,000',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 180,
  },
  {
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'family home suburb',
    address: '78 Garden Route, Constantia',
    price: 'R12,800,000',
    type: 'House',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 600,
  },
    {
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'penthouse view',
    address: 'Penthouse 10, V&A Waterfront',
    price: 'R25,000,000',
    type: 'Penthouse',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 320,
  },
];

const PropertyShowcase = () => {
  return (
    <section id="properties" className="py-16 sm:py-24 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold font-headline">Featured Properties</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Discover a selection of our finest properties available right now.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {properties.map((property, index) => (
            <PropertyCard key={index} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyShowcase;
