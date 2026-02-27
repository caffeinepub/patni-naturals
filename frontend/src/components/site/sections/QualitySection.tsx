import { Section } from '../Section';
import { CheckCircle2 } from 'lucide-react';

export function QualitySection() {
  const qualityPoints = [
    'Sourced directly from trusted farmers and suppliers',
    'Rigorous quality testing at every stage of production',
    'Traditional grinding methods to preserve natural oils and aroma',
    'Hygienic processing in state-of-the-art facilities',
    'No artificial colors, flavors, or preservatives',
    'Sealed packaging to maintain freshness and potency'
  ];

  return (
    <Section id="quality" background="muted">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-foreground">
            Our Quality Promise
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            At Patni Naturals, quality is not just a standard—it's our commitment to you. 
            We follow stringent processes to ensure that every product that reaches your kitchen 
            is pure, potent, and packed with authentic flavor.
          </p>
          
          <div className="space-y-4">
            {qualityPoints.map((point, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                <p className="text-foreground">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="rounded-lg overflow-hidden shadow-warm">
            <img
              src="/assets/generated/spice-icons-set.dim_512x512.png"
              alt="Quality spices and ingredients"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </Section>
  );
}
