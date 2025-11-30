
    // import React, { Suspense, lazy } from 'react';
    // import { Routes, Route } from 'react-router-dom';
    // import Layout from '@/components/Layout';
    // import { MountainSnow, Loader2 } from 'lucide-react';
    // import logo from '@/assets/logo.png';

    // const HomePage = lazy(() => import('@/pages/HomePage'));
    // const TreksPage = lazy(() => import('@/pages/TreksPage'));
    // const EventsPage = lazy(() => import('@/pages/EventsPage'));
    // const CommunityPage = lazy(() => import('@/pages/CommunityPage'));
    // const AboutPage = lazy(() => import('@/pages/AboutPage'));
    // const ContactPage = lazy(() => import('@/pages/ContactPage'));

    // const LoadingFallback = () => (
    //   <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-forest-green/20 to-sky-blue/20">
    //     {/* <MountainSnow className="w-24 h-24 text-primary animate-pulse" /> */}
    //     <img
    //       src={logo}
    //       alt="TreknBook Logo"
    //       className="w-24 h-24 animate-pulse"
    //     />      
    //     <Loader2 className="w-12 h-12 text-accent-yellow animate-spin mt-4" />
    //     <p className="mt-4 text-lg font-semibold text-secondary">Loading Your Adventure...</p>
    //   </div>
    // );

    // function App() {
    //   return (
    //     <Layout>
    //       <Suspense fallback={<LoadingFallback />}>
    //         <Routes>
    //           <Route path="/" element={<HomePage />} />
    //           <Route path="/treks" element={<TreksPage />} />
    //           <Route path="/events" element={<EventsPage />} />
    //           <Route path="/community" element={<CommunityPage />} />
    //           <Route path="/about" element={<AboutPage />} />
    //           <Route path="/contact" element={<ContactPage />} />
    //           {/* Add more routes as needed */}
    //         </Routes>
    //       </Suspense>
    //     </Layout>
    //   );
    // }

    // export default App;
  


import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import { MountainSnow, Loader2 } from 'lucide-react';
import logo from '@/assets/logo.png'; // NEW: Import your logo

const HomePage = lazy(() => import('@/pages/HomePage'));
const TreksPage = lazy(() => import('@/pages/TreksPage'));
const EventsPage = lazy(() => import('@/pages/EventsPage'));
const CommunityPage = lazy(() => import('@/pages/CommunityPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const EventDetailPage = lazy(() => import('@/pages/EventDetailPage')); // Make sure EventDetailPage is imported

const LoadingFallback = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-forest-green/20 to-sky-blue/20">
    {/* Replaced MountainSnow with your logo */}
    <img
      src={logo}
      alt="TreknBook Logo"
      className="w-24 h-24 animate-pulse" // Using your logo for the loading animation
    />
    <Loader2 className="w-12 h-12 text-accent-yellow animate-spin mt-4" />
    <p className="mt-4 text-lg font-semibold text-secondary">Loading Your Adventure...</p>
  </div>
);

function App() {
  return (
    <Layout>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/treks" element={<TreksPage />} />
          <Route path="/events" element={<EventsPage />} />
          {/* CRUCIAL: Ensure the dynamic route for EventDetailPage is present */}
          <Route path="/events/:id" element={<EventDetailPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Add more routes as needed */}
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;