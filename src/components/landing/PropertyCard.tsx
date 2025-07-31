import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BedDouble, Bath, Square, MapPin } from 'lucide-react';

type PropertyCardProps = {
  property: {
    imageUrl: string;
    imageHint: string;
    address: string;
    price: string;
    type: string;
    bedrooms: number;
    bathrooms: number;
    sqft: number;
  };
};

const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <CardHeader className="p-0">
        <div className="relative">
          <Image
            src={property.imageUrl}
            alt={`View of ${property.address}`}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint={property.imageHint}
          />
          <Badge variant="secondary" className="absolute top-2 right-2">{property.type}</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg mb-2 leading-tight">{property.address}</CardTitle>
        <p className="text-xl font-bold text-primary">{property.price}</p>
      </CardContent>
      <CardFooter className="p-4 bg-secondary/50 flex justify-between text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <BedDouble className="h-4 w-4 text-primary" />
          <span>{property.bedrooms}</span>
        </div>
        <div className="flex items-center gap-1">
          <Bath className="h-4 w-4 text-primary" />
          <span>{property.bathrooms}</span>
        </div>
        <div className="flex items-center gap-1">
          <Square className="h-4 w-4 text-primary" />
          <span>{property.sqft.toLocaleString()} m²</span>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PropertyCard;
