'use client';

import { useActionState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { createDishImageAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { LoaderCircle, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = { message: null, imageUrl: null, error: false };

export default function DishImageGenerator() {
  const [state, formAction, isPending] = useActionState(createDishImageAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.error ? 'Generation Failed' : 'Generation Success',
        description: state.message,
        variant: state.error ? 'destructive' : 'default',
      });
    }
    if (!state.error && state.imageUrl) {
        formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <Card className="max-w-2xl mx-auto bg-background/50">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-3">
            <Wand2 className="text-primary"/>
            Culinary Canvas
        </CardTitle>
        <CardDescription>
          Have a dish in mind? Use our AI to create a Michelin-star quality image of it.
        </CardDescription>
      </CardHeader>
      <form ref={formRef} action={formAction}>
        <CardContent>
          <div className="flex w-full items-center space-x-2">
            <Input 
              name="dishName" 
              placeholder="e.g., Spicy Tuna Crispy Rice" 
              required 
              className="text-base"
            />
            <Button type="submit" disabled={isPending} className="w-40">
              {isPending ? <LoaderCircle className="animate-spin" /> : 'Generate'}
            </Button>
          </div>
        </CardContent>
      </form>
      {(isPending || state.imageUrl) && (
        <CardFooter>
            <div className="w-full aspect-square relative mt-4 rounded-lg overflow-hidden border-4 border-primary/20 bg-muted/50 animate-pulse">
              {state.imageUrl && (
                <Image
                    src={state.imageUrl}
                    alt={state.message || 'Generated dish'}
                    fill
                    className="object-cover"
                    key={state.imageUrl}
                />
              )}
               {isPending && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <LoaderCircle className="w-12 h-12 text-primary animate-spin" />
                  </div>
                )}
            </div>
        </CardFooter>
      )}
    </Card>
  );
}
