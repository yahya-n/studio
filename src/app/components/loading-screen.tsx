'use client';

import * as React from 'react';
import { Logo } from '@/components/icons';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface LoadingScreenProps {
  progress: number;
  loadingComplete: boolean;
}

export default function LoadingScreen({ progress, loadingComplete }: LoadingScreenProps) {
  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-1000',
        loadingComplete ? 'opacity-0 pointer-events-none' : 'opacity-100'
      )}
    >
      <div className="w-full max-w-xs flex flex-col items-center gap-6">
        <Logo className="h-10 w-auto text-foreground" />
        <div className="w-full space-y-2 text-center">
          <Progress value={progress} className="h-2" />
          <p className="text-sm font-light text-muted-foreground tabular-nums">
            {Math.round(progress)}%
          </p>
        </div>
      </div>
    </div>
  );
}
