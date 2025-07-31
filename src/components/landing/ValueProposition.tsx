import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Home, Star, ShieldCheck, Bot } from 'lucide-react';

const features = [
  {
    icon: <Home className="h-8 w-8 text-primary" />,
    title: 'Curated Properties',
    description: 'Every home is carefully selected to meet our high standards of quality, comfort, and style.',
  },
  {
    icon: <Star className="h-8 w-8 text-primary" />,
    title: 'Expert Guidance',
    description: 'Our experienced agents are dedicated to providing personalized support throughout your journey.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Trusted & Transparent',
    description: 'We believe in clear communication and honest practices, ensuring a seamless and trustworthy experience.',
  },
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'Innovative AI Tools',
    description: 'Leverage our cutting-edge AI to craft perfect property descriptions, making your listing stand out.',
  },
];

const ValueProposition = () => {
  return (
    <section id="why-us" className="py-16 sm:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold font-headline">Why Choose Hlumisa Properties?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">We are committed to making your dream of homeownership a reality.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-primary">
              <CardHeader>
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                <CardDescription className="pt-2">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
