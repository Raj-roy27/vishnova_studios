import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Preloader from './components/layout/Preloader';
import PageTransition from './components/layout/PageTransition';
import Home from './pages/Home';
import Services from './pages/Services';
import Work from './pages/Work';
import CaseStudy from './pages/CaseStudy';
import Studio from './pages/Studio';
import Journal from './pages/Journal';
import Article from './pages/Article';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import useSmoothScroll from './hooks/useSmoothScroll';

// Layout wrapper for all pages
const Layout = () => {
  const [preloadFinished, setPreloadFinished] = useState(false);

  // Initialize Lenis smooth scrolling
  useSmoothScroll();

  return (
    <div className="min-h-screen flex flex-col bg-cosmic-black text-white relative">
      {/* Page Preloader */}
      <Preloader onComplete={() => setPreloadFinished(true)} />

      {preloadFinished && (
        <>
          {/* Header Navigation */}
          <Navbar />

          {/* Page content with page transition */}
          <main className="flex-grow w-full overflow-hidden">
            <PageTransition>
              <Outlet />
            </PageTransition>
          </main>

          {/* Footer */}
          <Footer />
        </>
      )}
    </div>
  );
};

// Router configurations
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '',
        element: <Home />,
      },
      {
        path: 'services',
        element: <Services />,
      },
      {
        path: 'work',
        element: <Work />,
      },
      {
        path: 'work/:slug',
        element: <CaseStudy />,
      },
      {
        path: 'studio',
        element: <Studio />,
      },
      {
        path: 'journal',
        element: <Journal />,
      },
      {
        path: 'journal/:slug',
        element: <Article />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
