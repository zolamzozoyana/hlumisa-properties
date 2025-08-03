'use client';

import Link from 'next/link';
import { Menu, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';

const Header = () => {
  const [isSheetOpen, setSheetOpen] = useState(false);

  const closeSheet = () => setSheetOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Home className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">Hlumisa Properties</span>
        </Link>
        <div className="flex flex-1 items-center justify-end">
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link href="/" className="transition-colors hover:text-accent">Properties</Link>
            <Link href="/generate-description" className="transition-colors hover:text-accent">AI Generator</Link>
            <Link href="https://forms.gle/C2AhP7LtypsciuGG9" target="_blank" className="transition-colors hover:text-accent">Contact</Link>
          </nav>
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col space-y-4 pt-8">
                <Link href="/" onClick={closeSheet} className="text-lg transition-colors hover:text-accent">Properties</Link>
                <Link href="/generate-description" onClick={closeSheet} className="text-lg transition-colors hover:text-accent">AI Generator</Link>
                <Link href="https://forms.gle/C2AhP7LtypsciuGG9" target="_blank" onClick={closeSheet} className="text-lg transition-colors hover:text-accent">Contact</Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
