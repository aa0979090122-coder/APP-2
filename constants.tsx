import { Category, CategoryId } from './types';
import React, { FC, SVGProps } from 'react';

const commonIconProps = {
  className: "w-6 h-6",
};

export const PencilIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.293 2.293a1 1 0 0 1 1.414 0l2 2a1 1 0 0 1 0 1.414l-12 12A1 1 0 0 1 7.414 19H4a1 1 0 0 1-1-1v-3.414a1 1 0 0 1 .293-.707l12-12zM16 6l-2-2 1-1 2 2-1 1z" />
  </svg>
);

export const BriefcaseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 6h-4V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zM10 4h4v2h-4V4z" />
  </svg>
);

export const HomeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="m21.71 11.29-9-9a1 1 0 0 0-1.42 0l-9 9a1 1 0 0 0 .71 1.71H4v8a1 1 0 0 0 1 1h4v-5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v5h4a1 1 0 0 0 1-1v-8h1.29a1 1 0 0 0 .71-1.71z" />
  </svg>
);

export const AppleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 20.995c-2.028 0-4.013-.78-5.657-2.228a8.001 8.001 0 01-1.488-10.133C6.066 6.84 8.87 6 12 6s5.934.84 7.145 2.634a8.001 8.001 0 01-1.488 10.133C16.013 20.215 14.028 20.995 12 20.995z"/>
    <path d="M12 6c0-2.36 1.543-4 4-4 .598 0 1.18.114 1.727.333a5.98 5.98 0 00-3.13 4.103C13.88 6.18 12.98 6 12 6z"/>
  </svg>
);

export const PaperPlaneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
);

export const BookIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/>
  </svg>
);

export const HeartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

export const StarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);

export const TrophyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M18.5 2h-13A2.5 2.5 0 0 0 3 4.5v5.32a3 3 0 0 0 1.9 2.75L6 13v5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-5l1.1-.43a3 3 0 0 0 1.9-2.75V4.5A2.5 2.5 0 0 0 18.5 2zM10 4h4v1h-4V4z"/></svg>
);
export const GiftIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M20 7H4a2 2 0 0 0-2 2v2h20V9a2 2 0 0 0-2-2zM2 13v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6H2zM12 2a3 3 0 0 0-3 3v2h6V5a3 3 0 0 0-3-3z"/></svg>
);
export const MusicIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
);
export const SunIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.64 5.64c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41l1.06 1.06c.39.39 1.02.39 1.41 0s.39-1.02 0-1.41L5.64 5.64zm12.72 12.72c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41l1.06 1.06c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41l-1.06-1.06zM5.64 18.36c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41l-1.06-1.06c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41l1.06 1.06zm12.72-12.72c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41l-1.06-1.06c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41l1.06 1.06z"/></svg>
);
export const MoonIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M10 2c-1.82 0-3.53.5-5 1.35C7.99 5.08 10 8.3 10 12s-2.01 6.92-5 8.65C6.47 21.5 8.18 22 10 22c5.52 0 10-4.48 10-10S15.52 2 10 2z"/></svg>
);
export const LeafIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M21 12a9 9 0 0 1-9 9c-1.61 0-3.12-.43-4.44-1.18A8.45 8.45 0 0 0 12 3a9 9 0 0 0-9 9 9 9 0 0 0 1.18 4.44A9 9 0 0 1 3 12a9 9 0 0 1 9-9 9 9 0 0 1 9 9z"/></svg>
);
export const PawIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 256 256" fill="currentColor"><path d="M156,120a36,36,0,1,0-40.42,35.92L128,184.22l12.42-28.3A36,36,0,0,0,156,120ZM52,84A28,28,0,1,0,80,56,28,28,0,0,0,52,84Zm52,24a28,28,0,1,0,28-28A28,28,0,0,0,104,108Zm100-24a28,28,0,1,0-28-28A28,28,0,0,0,204,84Zm-52,24a28,28,0,1,0,28-28A28,28,0,0,0,152,108Z"></path></svg>
);
export const WrenchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonIconProps} {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6l-4 4L1.3 6.3C.2 8.7.6 11.7 2.6 13.7c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.7-2.7c.4-.4.4-1.1 0-1.4z"/></svg>
);


const EmptyStudy: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 100 80" {...props}><g opacity="0.8"><path d="M20,70 Q10,60 20,50 L60,10 Q70,0 80,10 L90,20 Q100,30 90,40 L50,80 Q40,90 30,80 Z" fill="#E7F7F1" stroke="#7DCFB6" strokeWidth="2"></path><path d="M60,10 L90,40" stroke="#7DCFB6" strokeWidth="2"></path><circle cx="25" cy="25" r="3" fill="#7DCFB6"></circle></g></svg>
);
const EmptyWork: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 100 80" {...props}><g opacity="0.8"><rect x="15" y="25" width="70" height="45" rx="10" ry="10" fill="#ECF7FF" stroke="#8FD3FF" strokeWidth="2"></rect><path d="M35,25 V15 C35,10 40,5 45,5 H55 C60,5 65,10 65,15 V25" fill="none" stroke="#8FD3FF" strokeWidth="2"></path><rect x="45" y="42" width="10" height="5" rx="2" fill="#8FD3FF"></rect></g></svg>
);
const EmptyFamily: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 100 80" {...props}><g opacity="0.8"><path d="M5,40 L50,10 L95,40 V75 H5 Z" fill="#FFF6E5" stroke="#FFD37A" strokeWidth="2"></path><rect x="40" y="50" width="20" height="25" fill="#FFD37A" rx="3"></rect><circle cx="68" cy="30" r="8" fill="#FFD37A"></circle></g></svg>
);
const EmptyHealth: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 100 80" {...props}><g opacity="0.8"><path d="M50,75 C20,75 10,50 30,30 C45,15 55,15 70,30 C90,50 80,75 50,75 Z" fill="#FFE8ED" stroke="#FF8FA3" strokeWidth="2"></path><path d="M60,30 C60,20 70,15 70,25" stroke="#FF8FA3" strokeWidth="2" fill="none"></path></g></svg>
);
const EmptyMisc: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 100 80" {...props}><g opacity="0.8"><path d="M10,10 L90,40 L50,50 L40,90 Z" fill="#F3EDFF" stroke="#C6A7FF" strokeWidth="2"></path><path d="M10,10 L50,50" stroke="#C6A7FF" strokeWidth="1.5" strokeDasharray="4"></path></g></svg>
);
export const EmptyAll: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 100 80" {...props}><g opacity="0.7"><path d="M25,20 a15,15 0 1,1 0,40" fill="none" stroke="#6D6863" stroke-width="2" stroke-linecap="round"></path><path d="M75,20 a15,15 0 1,0 0,40" fill="none" stroke="#6D6863" stroke-width="2" stroke-linecap="round"></path><path d="M40,50 Q50,60 60,50" fill="none" stroke="#6D6863" stroke-width="2" stroke-linecap="round"></path></g></svg>
);

export const ICON_LIBRARY: Record<string, {id: string, component: FC<SVGProps<SVGSVGElement>>}> = {
  pencil: { id: 'pencil', component: PencilIcon },
  briefcase: { id: 'briefcase', component: BriefcaseIcon },
  home: { id: 'home', component: HomeIcon },
  apple: { id: 'apple', component: AppleIcon },
  paperplane: { id: 'paperplane', component: PaperPlaneIcon },
  book: { id: 'book', component: BookIcon },
  heart: { id: 'heart', component: HeartIcon },
  star: { id: 'star', component: StarIcon },
  trophy: { id: 'trophy', component: TrophyIcon },
  gift: { id: 'gift', component: GiftIcon },
  music: { id: 'music', component: MusicIcon },
  sun: { id: 'sun', component: SunIcon },
  moon: { id: 'moon', component: MoonIcon },
  leaf: { id: 'leaf', component: LeafIcon },
  paw: { id: 'paw', component: PawIcon },
  wrench: { id: 'wrench', component: WrenchIcon },
};

export const COLOR_PALETTES: Record<string, {id: string, label: string, colors: {deep: string, light: string}, tabClasses: {active: string, inactive: string}}> = {
  study: { id: 'study', label: '學業', colors: { deep: 'text-study-deep border-study-deep', light: 'bg-study-light' }, tabClasses: { active: 'bg-study-deep text-white shadow-md', inactive: 'bg-study-light text-study-deep hover:brightness-95'} },
  work: { id: 'work', label: '工作', colors: { deep: 'text-work-deep border-work-deep', light: 'bg-work-light' }, tabClasses: { active: 'bg-work-deep text-white shadow-md', inactive: 'bg-work-light text-work-deep hover:brightness-95'} },
  family: { id: 'family', label: '家庭', colors: { deep: 'text-family-deep border-family-deep', light: 'bg-family-light' }, tabClasses: { active: 'bg-family-deep text-white shadow-md', inactive: 'bg-family-light text-family-deep hover:brightness-95'} },
  health: { id: 'health', label: '健康', colors: { deep: 'text-health-deep border-health-deep', light: 'bg-health-light' }, tabClasses: { active: 'bg-health-deep text-white shadow-md', inactive: 'bg-health-light text-health-deep hover:brightness-95'} },
  misc: { id: 'misc', label: '雜事', colors: { deep: 'text-misc-deep border-misc-deep', light: 'bg-misc-light' }, tabClasses: { active: 'bg-misc-deep text-white shadow-md', inactive: 'bg-misc-light text-misc-deep hover:brightness-95'} },
  peach: { id: 'peach', label: '蜜桃', colors: { deep: 'text-orange-500 border-orange-500', light: 'bg-orange-100' }, tabClasses: { active: 'bg-orange-500 text-white shadow-md', inactive: 'bg-orange-100 text-orange-500 hover:brightness-95'} },
  forest: { id: 'forest', label: '森林', colors: { deep: 'text-green-600 border-green-600', light: 'bg-green-100' }, tabClasses: { active: 'bg-green-600 text-white shadow-md', inactive: 'bg-green-100 text-green-600 hover:brightness-95'} },
  ocean: { id: 'ocean', label: '海洋', colors: { deep: 'text-blue-600 border-blue-600', light: 'bg-blue-100' }, tabClasses: { active: 'bg-blue-600 text-white shadow-md', inactive: 'bg-blue-100 text-blue-600 hover:brightness-95'} },
};


export const INITIAL_CATEGORIES: Record<CategoryId, Category> = {
  study: {
    id: 'study', label: '學業', colorId: 'study', iconId: 'pencil',
    emptyState: { illustration: EmptyStudy, text: "這裡還空空的～\n要不要先寫一件事？" }
  },
  work: {
    id: 'work', label: '工作', colorId: 'work', iconId: 'briefcase',
    emptyState: { illustration: EmptyWork, text: "清空工作，好棒！\n需要的話隨時加進來。" }
  },
  family: {
    id: 'family', label: '家庭', colorId: 'family', iconId: 'home',
    emptyState: { illustration: EmptyFamily, text: "關於家人的事，\n都可以在這裡記下來喔。" }
  },
  health: {
    id: 'health', label: '健康', colorId: 'health', iconId: 'apple',
    emptyState: { illustration: EmptyHealth, text: "照顧自己最重要！\n有什麼計畫嗎？" }
  },
  misc: {
    id: 'misc', label: '雜事', colorId: 'misc', iconId: 'paperplane',
    emptyState: { illustration: EmptyMisc, text: "所有想不到分類的事，\n就先放在這裡吧 :)" }
  },
};

export const CATEGORY_ORDER: CategoryId[] = ['study', 'work', 'family', 'health', 'misc'];