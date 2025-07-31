'use server';

import {
  generatePropertyDescription,
  type GeneratePropertyDescriptionInput,
} from '@/ai/flows/generate-property-description';
import { z } from 'zod';

export interface FormState {
  status: 'idle' | 'success' | 'error';
  message: string;
  description: string;
}

const GeneratePropertyDescriptionSchema = z.object({
  propertyType: z.string(),
  location: z.string(),
  bedrooms: z.coerce.number(),
  bathrooms: z.coerce.number(),
  squareFootage: z.coerce.number(),
  amenities: z.string(),
  uniqueFeatures: z.string(),
});


export async function generateDescriptionAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = GeneratePropertyDescriptionSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: 'Invalid form data. Please check your inputs.',
      description: '',
    };
  }

  try {
    const result = await generatePropertyDescription(validatedFields.data as GeneratePropertyDescriptionInput);
    
    if (result.description) {
      return {
        status: 'success',
        message: 'Description generated successfully.',
        description: result.description,
      };
    } else {
        throw new Error('AI failed to generate a description.');
    }

  } catch (error) {
    return {
      status: 'error',
      message: error instanceof Error ? error.message : 'An unknown error occurred.',
      description: '',
    };
  }
}
