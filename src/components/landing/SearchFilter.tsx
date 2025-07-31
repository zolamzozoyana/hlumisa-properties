import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

const SearchFilter = () => {
  return (
    <section id="search" className="py-12 bg-secondary/30">
      <div className="container -mt-24 sm:-mt-28 z-10 relative">
        <Card className="shadow-xl">
          <CardContent className="p-4 sm:p-6">
            <form className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <div>
                <label htmlFor="location" className="block text-sm font-medium mb-1">Location</label>
                <Input id="location" placeholder="e.g., Cape Town, Sandton" />
              </div>
              <div>
                <label htmlFor="property-type" className="block text-sm font-medium mb-1">Property Type</label>
                <Select>
                  <SelectTrigger id="property-type">
                    <SelectValue placeholder="Any Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any Type</SelectItem>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="condo">Condo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                 <label htmlFor="price-range" className="block text-sm font-medium mb-1">Price Range</label>
                <Select>
                  <SelectTrigger id="price-range">
                    <SelectValue placeholder="Any Price" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any Price</SelectItem>
                    <SelectItem value="<500k">&lt; R5,000,000</SelectItem>
                    <SelectItem value="500k-1m">R5,000,000 - R10,000,000</SelectItem>
                    <SelectItem value=">1m">&gt; R10,000,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                <Search className="mr-2 h-4 w-4" />
                Search Properties
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SearchFilter;
