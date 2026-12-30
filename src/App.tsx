import { Routes, Route } from 'react-router-dom';
import { Layout } from './components';
import { HomePage, ProductsPage, CategoryPage, ProductDetailsPage, AboutPage, ContactPage, NotFound } from './pages/Pages';

/**
 * Route module — to mount inside the existing e-commerce app, import
 * `CatalogueRoutes` and render it under a parent route (e.g. path="/catalogue/*"),
 * or copy these <Route> definitions into the host router. Remove the
 * <BrowserRouter> in main.tsx in that case; the host app provides the router.
 */
export function CatalogueRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/category/:slug" element={<CategoryPage />} />
      <Route path="/product/:id" element={<ProductDetailsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Layout>
      <CatalogueRoutes />
    </Layout>
  );
}
