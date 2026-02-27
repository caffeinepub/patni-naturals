import { Section } from '../Section';
import { ArrowRight } from 'lucide-react';

export function HomeSection() {
  const scrollToProducts = () => {
    const element = document.querySelector('#products');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <Section id="home" className="pt-20 md:pt-32 pb-16 md:pb-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/patni-naturals-hero.dim_1600x700.png"
          alt="Premium spices and masalas"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 text-foreground animate-fade-in">
          Authentic Flavors,
          <br />
          <span className="text-primary">Naturally Crafted</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Experience the richness of traditional Indian spices with Patni Naturals. 
          Pure, premium quality masalas that bring authentic taste to your kitchen.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToProducts}
            className="inline-flex items-center px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors shadow-warm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Explore Our Products
            <ArrowRight className="ml-2" size={20} />
          </button>
          
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-3 bg-secondary text-secondary-foreground font-medium rounded-lg hover:bg-secondary/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </Section>
  );
}
