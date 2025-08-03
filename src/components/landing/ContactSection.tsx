import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold font-headline">Get In Touch</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Have questions or ready to start your journey? We're here to help.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-primary" />
              <div>
                <h4 className="font-semibold">Phone</h4>
                <a href="tel:+27214001000" className="text-muted-foreground hover:text-primary">+27 21 400 1000</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-primary" />
              <div>
                <h4 className="font-semibold">Email</h4>
                <a href="mailto:hello@hlumisaproperties.com" className="text-muted-foreground hover:text-primary">hello@hlumisaproperties.com</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="h-6 w-6 text-primary" />
              <div>
                <h4 className="font-semibold">Office</h4>
                <p className="text-muted-foreground">100 Main Road, Cape Town, 8001, South Africa</p>
              </div>
            </div>
          </div>

          <div className="text-center p-8 border rounded-lg shadow-lg bg-card">
              <h3 className="text-2xl font-headline mb-4">Ready to find your home?</h3>
              <p className="text-muted-foreground mb-6">
                Click the button below to fill out our inquiry form, and one of our agents will get back to you shortly.
              </p>
              <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90">
                <Link href="https://forms.gle/C2AhP7LtypsciuGG9" target="_blank">
                  Go to Inquiry Form
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
