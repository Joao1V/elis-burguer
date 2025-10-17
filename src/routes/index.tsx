import { createFileRoute } from '@tanstack/react-router';
import { AboutSection } from '@/components/about-section.tsx';
import { HeroSection } from '@/components/hero-section.tsx';

export const Route = createFileRoute('/')({
   component: App,
});

function App() {
   return (
      <main className="min-h-screen">
         <HeroSection />
         <AboutSection />
      </main>
   );
}
