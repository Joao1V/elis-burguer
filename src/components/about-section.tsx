import { Card } from '@heroui/react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, Clock, Flame } from 'lucide-react';
import { useMemo } from 'react';
import { defaultViewport, makeVariants } from '@/lib/motion';

export function AboutSection() {
   const reduce = useReducedMotion();
   const { container, fadeUp, scaleIn } = makeVariants(reduce);

   const cards = useMemo(
      () => [
         {
            title: 'Ingredientes Fresquinhos',
            description:
               'A gente seleciona os melhores ingredientes locais pra garantir aquele sabor de verdade em cada mordida.',
            icon: <Flame className="h-8 w-8 text-primary" />,
         },
         {
            title: 'Rapidinho na Sua Casa',
            description: `Seu burger preparado na hora e entregue quentinho em até 30 minutos. Sem enrolação!`,
            icon: <Clock className="h-8 w-8 text-primary" />,
         },
         {
            title: 'Receitas de Dar Água na Boca',
            description: `Burgers artesanais com receitas exclusivas do chef Eli, premiado nacionalmente. É sabor de verdade!`,
            icon: <Award className="h-8 w-8 text-primary" />,
         },
      ],
      [],
   );

   return (
      <section id="sobre" className="py-20 bg-muted/30">
         <div className="container mx-auto px-4">
            <motion.div
               className="text-center max-w-3xl mx-auto mb-16"
               variants={container}
               initial="hidden"
               whileInView="show"
               viewport={defaultViewport}
            >
               <motion.h2
                  className="text-4xl md:text-5xl font-bold mb-4 text-balance leading-tight"
                  variants={fadeUp}
               >
                  Por que escolher o Eli's Burguer?
               </motion.h2>
               <motion.p className="text-lg text-foreground-500 leading-relaxed" variants={fadeUp}>
                  Somos apaixonados por criar hambúrgueres excepcionais que combinam tradição,
                  qualidade e sabor incomparável.
               </motion.p>
            </motion.div>

            <motion.div
               className="grid md:grid-cols-3 gap-8"
               variants={container}
               initial="hidden"
               whileInView="show"
               viewport={defaultViewport}
            >
               {cards.map((card, index) => (
                  <motion.div key={index} variants={scaleIn}>
                     <Card className="text-card-foreground flex flex-col gap-4 rounded-xl shadow-sm p-8 text-center space-y-4 hover:shadow-lg transition-shadow h-full">
                        <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                           {card.icon}
                        </div>
                        <h3 className="text-xl font-bold">{card.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{card.description}</p>
                     </Card>
                  </motion.div>
               ))}
            </motion.div>
         </div>
      </section>
   );
}
