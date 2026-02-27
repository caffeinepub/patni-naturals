import { Section } from '../Section';
import { Leaf, Award, Heart } from 'lucide-react';

export function AboutSection() {
  const values = [
    {
      icon: Leaf,
      title: 'Natural & Pure',
      description: 'We source only the finest natural ingredients, free from artificial additives and preservatives.'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Every batch is carefully crafted and tested to ensure consistent excellence in taste and aroma.'
    },
    {
      icon: Heart,
      title: 'Made with Care',
      description: 'Traditional recipes passed down through generations, prepared with love and attention to detail.'
    }
  ];

  return (
    <Section id="about" background="muted">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-foreground">
          Our Story
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
          Patni Naturals was born from a passion for authentic Indian flavors and a commitment to quality. 
          For generations, our family has been perfecting the art of spice blending, combining traditional 
          wisdom with modern quality standards.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Today, we bring you the same premium masalas that have delighted families for decades. Each product 
          is a testament to our dedication to purity, authenticity, and the rich culinary heritage of India.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        {values.map((value, index) => (
          <div
            key={index}
            className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-warm transition-shadow"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
              <value.icon size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
            <p className="text-muted-foreground">{value.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
