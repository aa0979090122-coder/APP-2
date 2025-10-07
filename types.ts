import { FC, SVGProps } from 'react';

export type CategoryId = 'study' | 'work' | 'family' | 'health' | 'misc';

export interface Category {
  id: CategoryId;
  label: string;
  colorId: string; // ID referencing a palette in COLOR_PALETTES
  iconId: string; // ID referencing an icon in ICON_LIBRARY
  emptyState: {
    illustration: FC<SVGProps<SVGSVGElement>>;
    text: string;
  };
}

export interface Task {
  id: number;
  text: string;
  category: CategoryId;
}
