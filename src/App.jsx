import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Cart, { CartContext } from './components/Cart';
import { products } from './data';
import ExitPopup from './components/ExitPopup';
import NewsletterPopup from './components/NewsletterPopup';
import ScrollToTop from './components/ScrollToTop';
import { CurrencyProvider } from './currency';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './pages/Product';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';
import Blog from './pages/Blog';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Pets from './pages/Pets';
import Accessories from './pages/Accessories';
import Reviews from './pages/Reviews';
import Legal from './pages/Legal';
import Activity from './pages/Activity';
import WhyChooseUs from './pages/WhyChooseUs';
import ProtectFrom from './pages/ProtectFrom';
import { activities } from './data/activities';

export function AppShell() {
  const [cartOpen, setCartOpen] = useState(false);
  // Elk onderdeel kan de winkelmand openen met window.dispatchEvent(new Event('ba:cart-open')).
  useEffect(() => {
    const open = () => setCartOpen(true);
    // De chatagent (obtained-chat widget) kan producten in de mand leggen.
    const fromChat = (e) => {
      const d = e.detail || {};
      const p = products.find((x) => x.id === d.id);
      if (!p) return;
      if (p.sizes) CartContext.add(p, d.size || p.sizes[0], d.color || p.colors[0], 1);
      else CartContext.add(p, null, null, 1);
      setCartOpen(true);
    };
    window.addEventListener('ba:cart-open', open);
    window.addEventListener('chat:add-to-cart', fromChat);
    return () => { window.removeEventListener('ba:cart-open', open); window.removeEventListener('chat:add-to-cart', fromChat); };
  }, []);

  return (
      <CurrencyProvider>
        <ScrollToTop />
        <Nav onCartOpen={() => setCartOpen(true)} />
        <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
        <ExitPopup />
        <NewsletterPopup />
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:category" element={<Shop />} />
            <Route path="/product/:id" element={<Product onCartOpen={() => setCartOpen(true)} />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Blog />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            {/* Activiteitenpagina's — inhoud staat in src/data/activities.js.
                Eén component, vier routes. Nieuwe activiteit = blok in dat bestand. */}
            {activities.map(a => (
              <Route key={a.slug} path={`/${a.slug}`}
                element={<Activity onCartOpen={() => setCartOpen(true)} />} />
            ))}
            <Route path="/why-choose-us" element={<WhyChooseUs />} />
            <Route path="/protect/:bug" element={<ProtectFrom />} />
            <Route path="/pets" element={<Pets />} />
            <Route path="/accessories" element={<Accessories />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/privacy" element={<Legal />} />
            <Route path="/returns" element={<Legal />} />
            <Route path="/terms" element={<Legal />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </CurrencyProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
