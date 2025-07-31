'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateDescriptionAction, type FormState } from '../actions';
import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2 } from 'lucide-react';

const formSchema = z.object({
  propertyType: z.string().min(1, 'Property type is required'),
  location: z.string().min(1, 'Location is required'),
  bedrooms: z.coerce.number().min(1, 'At least one bedroom is required'),
  bathrooms: z.coerce.number().min(1, 'At least one bathroom is required'),
  squareFootage: z.coerce.number().min(1, 'Square footage is required'),
  amenities: z.string().min(1, 'Amenities are required'),
  uniqueFeatures: z.string().min(1, 'Unique features are required'),
});

type FormData = z.infer<typeof formSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Description
        </>
      )}
    </Button>
  );
}

export default function DescriptionGeneratorForm() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  const initialState: FormState = {
    status: 'idle',
    message: '',
    description: '',
  };

  const [state, formAction] = useFormState(generateDescriptionAction, initialState);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      propertyType: 'House',
      location: 'Cape Town',
      bedrooms: 3,
      bathrooms: 2,
      squareFootage: 250,
      amenities: 'Swimming pool, Secure parking, High-speed internet',
      uniqueFeatures: 'Ocean views, Modern kitchen, Large garden',
    },
  });

  useEffect(() => {
    if (state.status === 'error') {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  const onFormSubmit = (data: FormData) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, String(value));
    });
    formAction(formData);
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="pt-6">
          <form
            ref={formRef}
            action={formAction}
            onSubmit={form.handleSubmit(onFormSubmit)}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="propertyType">Property Type</Label>
                <Input id="propertyType" {...form.register('propertyType')} />
                {form.formState.errors.propertyType && <p className="text-sm text-destructive">{form.formState.errors.propertyType.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" {...form.register('location')} />
                {form.formState.errors.location && <p className="text-sm text-destructive">{form.formState.errors.location.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="bedrooms">Bedrooms</Label>
                <Input id="bedrooms" type="number" {...form.register('bedrooms')} />
                 {form.formState.errors.bedrooms && <p className="text-sm text-destructive">{form.formState.errors.bedrooms.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="bathrooms">Bathrooms</Label>
                <Input id="bathrooms" type="number" {...form.register('bathrooms')} />
                 {form.formState.errors.bathrooms && <p className="text-sm text-destructive">{form.formState.errors.bathrooms.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="squareFootage">Square Footage (m²)</Label>
                <Input id="squareFootage" type="number" {...form.register('squareFootage')} />
                {form.formState.errors.squareFootage && <p className="text-sm text-destructive">{form.formState.errors.squareFootage.message}</p>}
              </div>
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="amenities">Amenities (comma-separated)</Label>
                <Textarea id="amenities" {...form.register('amenities')} rows={3} />
                {form.formState.errors.amenities && <p className="text-sm text-destructive">{form.formState.errors.amenities.message}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="uniqueFeatures">Unique Features (comma-separated)</Label>
                <Textarea id="uniqueFeatures" {...form.register('uniqueFeatures')} rows={3} />
                {form.formState.errors.uniqueFeatures && <p className="text-sm text-destructive">{form.formState.errors.uniqueFeatures.message}</p>}
            </div>
            
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      {state.status === 'success' && state.description && (
        <Card className="bg-secondary/30">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center">
              <Wand2 className="mr-2 text-accent" />
              Generated Description
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-stone dark:prose-invert max-w-none p-4 rounded-md border bg-background">
              <p>{state.description}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
