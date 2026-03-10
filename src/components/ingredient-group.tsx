import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface IngredientGroupProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export function IngredientGroup({ title, icon, children }: IngredientGroupProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 font-headline text-2xl">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
