import type { Variants } from 'framer-motion';

export type VariantMap = {
   container: Variants;
   fadeUp: Variants;
   fadeIn: Variants;
   scaleIn: Variants;
   slideDown: Variants;
   imageEnter: Variants;
   cardEnter: Variants;
};

export function makeVariants(shouldReduceMotion: boolean | null): VariantMap {
   const container: Variants = {
      hidden: { opacity: 0 },
      show: {
         opacity: 1,
         transition: { delayChildren: 0.1 },
      },
   };

   const fadeUp: Variants = {
      hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
      show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
   };

   const fadeIn: Variants = {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
   };

   const scaleIn: Variants = {
      hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 },
      show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: 'easeOut' } },
   };

   const slideDown: Variants = {
      hidden: { opacity: 0, y: shouldReduceMotion ? 0 : -16 },
      show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
   };

   const imageEnter: Variants = {
      hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 },
      show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
   };

   const cardEnter: Variants = {
      hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16, scale: shouldReduceMotion ? 1 : 0.98 },
      show: {
         opacity: 1,
         y: 0,
         scale: 1,
         transition: { duration: 0.45, ease: 'easeOut', delay: 0.2 },
      },
   };

   return { container, fadeUp, fadeIn, scaleIn, slideDown, imageEnter, cardEnter };
}

export const defaultViewport = { once: true, amount: 0.3 } as const;
