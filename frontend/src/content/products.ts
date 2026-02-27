export interface Product {
  name: string;
  description: string;
  spiceLevel?: 'Mild' | 'Medium' | 'Hot';
  bestFor?: string;
  packaging?: string;
}

export const products: Product[] = [
  {
    name: 'Garam Masala',
    description: 'A fragrant blend of warming spices including cardamom, cinnamon, cloves, and black pepper. Perfect for adding depth to curries and gravies.',
    spiceLevel: 'Medium',
    bestFor: 'Curries, gravies, rice dishes',
    packaging: '50g, 100g, 200g'
  },
  {
    name: 'Turmeric Powder',
    description: 'Pure, vibrant turmeric powder with earthy flavor and natural golden color. Known for its health benefits and essential in Indian cooking.',
    spiceLevel: 'Mild',
    bestFor: 'Curries, dal, marinades',
    packaging: '100g, 250g, 500g'
  },
  {
    name: 'Red Chili Powder',
    description: 'Premium quality red chili powder with the perfect balance of heat and flavor. Made from sun-dried red chilies.',
    spiceLevel: 'Hot',
    bestFor: 'All spicy dishes, marinades',
    packaging: '50g, 100g, 250g'
  },
  {
    name: 'Coriander Powder',
    description: 'Freshly ground coriander seeds with a sweet, citrusy aroma. A staple spice that enhances the flavor of any dish.',
    spiceLevel: 'Mild',
    bestFor: 'Curries, chutneys, vegetables',
    packaging: '100g, 250g, 500g'
  },
  {
    name: 'Cumin Powder',
    description: 'Aromatic cumin powder with a warm, earthy flavor. Essential for tempering and adding depth to Indian dishes.',
    spiceLevel: 'Mild',
    bestFor: 'Tempering, curries, raita',
    packaging: '50g, 100g, 200g'
  },
  {
    name: 'Biryani Masala',
    description: 'A special blend of aromatic spices crafted specifically for authentic biryani. Includes saffron, bay leaves, and exotic spices.',
    spiceLevel: 'Medium',
    bestFor: 'Biryani, pulao, rice dishes',
    packaging: '50g, 100g'
  },
  {
    name: 'Chaat Masala',
    description: 'Tangy and savory spice mix with black salt, cumin, and dried mango powder. Perfect for street food and snacks.',
    spiceLevel: 'Mild',
    bestFor: 'Chaat, salads, fruits, snacks',
    packaging: '50g, 100g'
  },
  {
    name: 'Kashmiri Chili Powder',
    description: 'Mild heat with vibrant red color, made from Kashmiri chilies. Adds beautiful color without overwhelming spiciness.',
    spiceLevel: 'Mild',
    bestFor: 'Tandoori dishes, gravies',
    packaging: '50g, 100g, 200g'
  },
  {
    name: 'Pav Bhaji Masala',
    description: 'Authentic Mumbai-style spice blend for pav bhaji. A perfect mix of spices that creates the signature street food flavor.',
    spiceLevel: 'Medium',
    bestFor: 'Pav bhaji, mixed vegetables',
    packaging: '50g, 100g'
  }
];
