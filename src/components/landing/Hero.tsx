import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative bg-secondary/30">
        <div className="container mx-auto py-24 sm:py-32 lg:py-40 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-headline tracking-tight">
            Find Your Foundation, Build Your Future.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
            At Hlumisa Properties, we don't just sell properties; we help you discover the perfect place to grow, create, and live your story.
          </p>
          <div className="mt-10 flex justify-center gap-x-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="#properties">Explore Listings</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="https://forms.gle/C2AhP7LtypsciuGG9" target="_blank">Get In Touch</Link>
            </Button>
          </div>
        </div>
    </section>
  );
};

export default Hero;
