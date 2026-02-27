import { Flame } from 'lucide-react';

interface Product {
  name: string;
  description: string;
  spiceLevel?: 'Mild' | 'Medium' | 'Hot';
  bestFor?: string;
  packaging?: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const getSpiceLevelColor = (level?: string) => {
    switch (level) {
      case 'Hot':
        return 'text-destructive';
      case 'Medium':
        return 'text-accent';
      case 'Mild':
        return 'text-primary';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="group bg-card border border-border rounded-lg p-6 hover:shadow-warm transition-all duration-300 hover:-translate-y-1">
      <div className="mb-4">
        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {product.description}
        </p>
      </div>

      <div className="space-y-2 text-sm">
        {product.spiceLevel && (
          <div className="flex items-center space-x-2">
            <Flame className={getSpiceLevelColor(product.spiceLevel)} size={16} />
            <span className="text-muted-foreground">Spice Level:</span>
            <span className="font-medium">{product.spiceLevel}</span>
          </div>
        )}

        {product.bestFor && (
          <div className="flex items-start space-x-2">
            <span className="text-muted-foreground">Best for:</span>
            <span className="font-medium flex-1">{product.bestFor}</span>
          </div>
        )}

        {product.packaging && (
          <div className="flex items-center space-x-2">
            <span className="text-muted-foreground">Packaging:</span>
            <span className="font-medium">{product.packaging}</span>
          </div>
        )}
      </div>
    </div>
  );
}
