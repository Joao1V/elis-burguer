import { Button } from '@heroui/react';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, Sandwich } from 'lucide-react';
import { defaultViewport, makeVariants } from '@/lib/motion';

export function Header() {
   const reduce = useReducedMotion();
   const { container, fadeUp, slideDown } = makeVariants(reduce);

   return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-md border-b border-border">
         <div className="container mx-auto px-4 py-4">
            <motion.div
               className="flex items-center justify-between"
               variants={container}
               initial="hidden"
               whileInView="show"
               viewport={defaultViewport}
            >
               <motion.div className="flex items-center gap-2" variants={fadeUp}>
                  <Sandwich className="h-8 w-8 text-primary" />
                  <div className="text-2xl font-bold text-primary leading-none">Eli's Burguer</div>
               </motion.div>

               <motion.nav className="hidden md:flex items-center gap-6" variants={fadeUp}>
                  <motion.a
                     href="#home"
                     className="text-sm font-medium text-secondary-foreground hover:text-primary transition-colors"
                     variants={slideDown}
                  >
                     Início
                  </motion.a>
                  <motion.a
                     href="#sobre"
                     className="text-sm font-medium text-secondary-foreground hover:text-primary transition-colors"
                     variants={slideDown}
                  >
                     Sobre
                  </motion.a>
                  <motion.a
                     href="#cardapio"
                     className="text-sm font-medium text-secondary-foreground hover:text-primary transition-colors"
                     variants={slideDown}
                  >
                     Cardápio
                  </motion.a>
                  <motion.a
                     href="#contato"
                     className="text-sm font-medium text-secondary-foreground hover:text-primary transition-colors"
                     variants={slideDown}
                  >
                     Contato
                  </motion.a>
               </motion.nav>

               <motion.div className="flex items-center gap-4" variants={fadeUp}>
                  <Button className="hidden md:inline-flex bg-primary text-primary-foreground hover:bg-primary/90 ">
                     Fazer Pedido
                  </Button>
                  <Button
                     variant="ghost"
                     // size="icon"
                     className="md:hidden text-secondary-foreground hover:text-primary"
                  >
                     <Menu className="h-5 w-5" />
                  </Button>
               </motion.div>
            </motion.div>
         </div>
      </header>
   );
}
