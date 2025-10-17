import { Button, Image } from '@heroui/react';
import { motion, useReducedMotion, useInView, animate } from 'framer-motion';
import { MapPin, Phone } from 'lucide-react';
import { defaultViewport, makeVariants } from '@/lib/motion';
import { useEffect, useRef, useState } from 'react';

function CountUp({ target, duration = 1.6, suffix = '' }: { target: number; duration?: number; suffix?: string }) {
   const reduce = useReducedMotion() ?? false;
   const ref = useRef<HTMLSpanElement | null>(null);
   const inView = useInView(ref, { once: true, amount: 0.6 });
   const [value, setValue] = useState<number>(reduce ? target : 0);

   useEffect(() => {
      if (!inView) return;
      if (reduce) {
         setValue(target);
         return;
      }
      const controls = animate(0, target, {
         duration,
         ease: 'easeOut',
         onUpdate: (v) => setValue(Math.floor(v)),
      });
      return () => controls.stop();
   }, [inView, reduce, target, duration]);

   return (
      <span ref={ref}>
         {value}
         {suffix}
      </span>
   );
}

export function HeroSection() {
   const shouldReduceMotion = useReducedMotion() ?? false;

   const { container, fadeUp, imageEnter, cardEnter } = makeVariants(shouldReduceMotion);

   return (
      <section id="home" className="pt-24 pb-12 md:pt-32 md:pb-20 overflow-x-hidden">
         <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
               <motion.div
                  className="space-y-8"
                  variants={container}
                  initial="hidden"
                  whileInView="show"
                  viewport={defaultViewport}
               >
                  <div className="space-y-4">
                     <motion.h1
                        className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight break-words hyphens-auto drop-shadow-lg"
                        variants={fadeUp}
                     >
                        Os melhores hambúrgueres da cidade
                     </motion.h1>
                     <motion.p
                        className="text-lg md:text-xl text-foreground-500 leading-relaxed max-w-xl"
                        variants={fadeUp}
                     >
                        Sabor autêntico, ingredientes frescos e qualidade incomparável. Venha
                        experimentar a experiência Eli's Burguer.
                     </motion.p>
                  </div>

                  <motion.div className="flex flex-col sm:flex-row gap-4" variants={fadeUp}>
                     <Button size="lg" color={'primary'}>
                        Fazer Pedido Agora
                     </Button>
                     <Button
                        size="lg"
                        variant="bordered"
                        className="text-base px-8 py-6 bg-transparent"
                     >
                        Ver Cardápio
                     </Button>
                  </motion.div>

                  <motion.div className="flex flex-col sm:flex-row gap-6 pt-4" variants={fadeUp}>
                     <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-3 rounded-full">
                           <Phone className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                           <p className="text-sm text-muted-foreground">Ligue agora</p>
                           <p className="font-semibold">(11) 9999-9999</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-3 rounded-full">
                           <MapPin className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                           <p className="text-sm text-muted-foreground">Visite-nos</p>
                           <p className="font-semibold">Rua das Flores, 123</p>
                        </div>
                     </div>
                  </motion.div>
               </motion.div>

               <div className="relative">
                  <motion.div
                     className="relative aspect-square rounded-2xl overflow-hidden bg-muted"
                     variants={imageEnter}
                     initial="hidden"
                     whileInView="show"
                     viewport={defaultViewport}
                     animate={
                        shouldReduceMotion
                           ? undefined
                           : {
                                y: [0, -8, 0],
                                rotate: [0, -0.5, 0.5, 0],
                                transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                             }
                     }
                  >
                     <Image
                        src="/heroburguer.png"
                        alt="Hambúrguer artesanal do Eli's Burguer"
                        className="object-cover"
                     />
                  </motion.div>
                  <motion.div
                     className="z-10 bg-foreground text-foreground-200 absolute -bottom-6 left-0 sm:-left-6 border border-border rounded-xl p-6 shadow-lg max-w-[200px]"
                     variants={cardEnter}
                     initial="hidden"
                     whileInView="show"
                     viewport={defaultViewport}
                  >
                     <p className="text-3xl font-bold text-accent"><CountUp target={100} suffix="+" /></p>
                     <p className="text-sm text-muted-foreground">Clientes satisfeitos por dia</p>
                  </motion.div>
               </div>
            </div>
         </div>
      </section>
   );
}
