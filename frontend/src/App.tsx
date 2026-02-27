import { HeaderNav } from './components/site/HeaderNav';
import { Footer } from './components/site/Footer';
import { HomeSection } from './components/site/sections/HomeSection';
import { AboutSection } from './components/site/sections/AboutSection';
import { ProductsSection } from './components/site/sections/ProductsSection';
import { QualitySection } from './components/site/sections/QualitySection';
import { ContactSection } from './components/site/sections/ContactSection';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <HeaderNav />
      <main className="flex-1">
        <HomeSection />
        <AboutSection />
        <ProductsSection />
        <QualitySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
