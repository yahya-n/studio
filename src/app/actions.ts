'use server';

import { generateDishImage } from '@/ai/flows/generate-dish-image';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const schema = z.object({
  dishName: z.string().min(3, { message: 'Dish name must be at least 3 characters.' }),
});

type State = {
  message: string | null;
  imageUrl: string | null;
  error?: boolean;
};

export async function createDishImageAction(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = schema.safeParse({
    dishName: formData.get('dishName'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.dishName?.[0] ?? 'Invalid input.',
      imageUrl: null,
      error: true,
    };
  }
  
  const dishName = validatedFields.data.dishName;

  try {
    const result = await generateDishImage({ dishName });
    revalidatePath('/');
    return {
      message: `Image for "${dishName}" generated.`,
      imageUrl: result.imageUrl,
    };
  } catch (error) {
    console.error('Image generation failed:', error);
    return {
      message: 'Failed to generate image. The model may be unavailable.',
      imageUrl: null,
      error: true,
    };
  }
}
