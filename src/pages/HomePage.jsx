
// import React, { useState, useEffect } from 'react';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { ArrowRight, MapPin, Users, Award, Star, Zap, ShieldCheck, TreePine, Sun, CloudRain, TrendingUp, Loader2, Clock } from 'lucide-react'; // Import Clock icon
// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';

// const MotionCard = motion(Card);

// const whatWeDoItems = [
//   { title: 'Treks', icon: <TrendingUp className="w-10 h-10 text-primary" />, description: 'Explore breathtaking trails and majestic forts.' },
//   { title: 'Camping', icon: <TreePine className="w-10 h-10 text-primary" />, description: 'Sleep under the stars and enjoy campfire nights.' },
//   { title: 'Corporate Tours', icon: <Users className="w-10 h-10 text-primary" />, description: 'Customized adventure outings for your team.' },
//   { title: 'Team Building', icon: <Zap className="w-10 h-10 text-primary" />, description: 'Engaging activities to foster teamwork.' },
//   { title: 'Social Events', icon: <Award className="w-10 h-10 text-primary" />, description: 'Fun and adventurous social gatherings.' },
// ];

// const testimonials = [
//   { id: 1, name: 'Aarav Patel', quote: 'An unforgettable experience! The guides were amazing and the views were stunning. Highly recommend TreknBook!', imageSlug: 'happy hiker portrait' },
//   { id: 2, name: 'Priya Sharma', quote: 'The corporate trek was perfectly organized. Our team had a fantastic time bonding in nature.', imageSlug: 'group of colleagues smiling outdoors' },
//   { id: 3, name: 'Rohan Desai', quote: 'Camping under the stars was magical. Everything was well-managed, from food to safety.', imageSlug: 'person stargazing by a tent' },
// ];

// const HomePage = () => {
//   const [upcomingEvents, setUpcomingEvents] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchActiveEvents = async () => {
//       try {
//         const response = await fetch('http://localhost:9090/api/events?active=true');
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }
//         const data = await response.json();
//         const activeAndFutureEvents = data
//           .filter(event => new Date(event.date) >= new Date())
//           .sort((a, b) => new Date(a.date) - new Date(b.date));

//         setUpcomingEvents(activeAndFutureEvents.slice(0, 3));
//       } catch (err) {
//         setError(err.message);
//         console.error("Failed to fetch upcoming events:", err);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchActiveEvents();
//   }, []);

//   const getBadgeText = (event) => {
//     const eventDate = new Date(event.date);
//     const now = new Date();
//     const diffTime = Math.abs(eventDate - now);
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

//     if (diffDays <= 7 && eventDate >= now) return '🚀 Last Chance!';
//     if (event.price < 1000 && event.active) return '💰 Budget Friendly';
//     if (event.category === 'Monsoon Special') return '🌧️ Monsoon Special'; // Example: if category from backend
//     return '✨ New Adventure';
//   };

//   const getBadgeVariant = (event) => {
//     const badgeText = getBadgeText(event);
//     if (badgeText === '🚀 Last Chance!') return 'destructive';
//     if (badgeText === '💰 Budget Friendly') return 'secondary';
//     if (badgeText === '🌧️ Monsoon Special') return 'default';
//     return 'default';
//   };


//   return (
//     <div className="space-y-16 md:space-y-24 pb-16">
//       <section className="relative h-[70vh] md:h-[85vh] flex items-center justify-center text-center text-white overflow-hidden">
//         <div className="absolute inset-0 bg-black/50 z-10"></div>
//         <img
//           alt="Majestic mountain range at sunset for hero background"
//           className="absolute inset-0 w-full h-full object-cover object-center"
//           src="https://images.unsplash.com/photo-1517596291543-173880b2fe63" />
//         <motion.div
//           className="relative z-20 p-4"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.2 }}
//         >
//           <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-heading mb-4 drop-shadow-xl">
//             TreknBook
//           </h1>
//           <p className="text-xl md:text-2xl lg:text-3xl font-medium mb-8 drop-shadow-lg">
//             Where Every Trail Leads to a Story
//           </p>
//           <Button size="lg" className="bg-accent-yellow text-black hover:bg-accent-yellow/90 text-lg px-8 py-6 rounded-full shadow-xl transform hover:scale-105 transition-transform animate-pulse-glow" asChild>
//             <Link to="/treks">
//               Explore Adventures <ArrowRight className="ml-2 h-5 w-5" />
//             </Link>
//           </Button>
//         </motion.div>
//         <div
//           className="absolute bottom-0 left-0 right-0 h-1/4 sm:h-1/3 z-10"
//           style={{
//             backgroundImage: "url(\"data:image/svg+xml;charset=utf8,%3Csvg viewBox='0 0 1440 320' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='%23ffffff' fill-opacity='1' d='M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,245.3C672,267,768,277,864,256C960,235,1056,181,1152,160C1248,139,1344,149,1392,154.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'%3E%3C/path%3E%3C/svg%3E\")",
//             backgroundRepeat: 'no-repeat',
//             backgroundSize: 'cover',
//             backgroundPosition: 'bottom'
//           }}
//         ></div>
//       </section>

//       {/* Upcoming Treks & Events Slider (now dynamic) */}
//       <section className="container mx-auto px-4">
//         <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Upcoming Adventures</h2>
//         <p className="text-center text-muted-foreground mb-10 text-lg">Don't miss out on these exciting journeys!</p>

//         {isLoading && (
//           <div className="flex justify-center items-center py-10">
//             <Loader2 className="w-12 h-12 text-primary animate-spin" />
//             <p className="ml-3 text-lg text-muted-foreground">Loading upcoming events...</p>
//           </div>
//         )}
//         {error && (
//           <div className="text-center text-red-500 py-10">
//             <p>Error: {error}</p>
//             <p>Could not load upcoming events. Please try again later.</p>
//           </div>
//         )}
//         {!isLoading && !error && upcomingEvents.length === 0 && (
//           <p className="col-span-full text-center text-muted-foreground py-10 text-lg">No upcoming active events at the moment. Check back soon!</p>
//         )}

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {upcomingEvents.map((event, index) => (
//             <MotionCard
//               key={event.id}
//               className="group overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 border-2 border-transparent hover:border-primary"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//             >
//               <div className="relative h-56">
//                 <img
//                   alt={event.name}
//                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                   src={event.imageUrl || "https://images.unsplash.com/photo-1651932733903-cece45add6ff"} // Use backend image or placeholder
//                 />
//                 <Badge variant={getBadgeVariant(event)} className="absolute top-3 right-3 text-xs">{getBadgeText(event)}</Badge>
//               </div>
//               <CardContent className="p-6">
//                 <CardTitle className="text-xl mb-2 group-hover:text-accent-yellow transition-colors">{event.name}</CardTitle>
//                 <div className="flex justify-between text-sm text-muted-foreground mb-1">
//                   <span>₹{event.price ? event.price.toFixed(2) : 'N/A'}</span>
//                   <span className="flex items-center"><Clock size={14} className="mr-1"/>{event.duration || 'N/A'}</span> {/* NEW: Display Duration */}
//                 </div>
//                 <div className="flex justify-between text-sm text-muted-foreground mb-3">
//                   <span>{new Date(event.date).toLocaleDateString()}</span>
//                   <span className="flex items-center"><MapPin size={14} className="mr-1"/>{event.location}</span>
//                 </div>
//                 <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground" asChild>
//                   <Link to={`/events/${event.id}`}>View Details <ArrowRight className="ml-2 h-4 w-4" /></Link>
//                 </Button>
//               </CardContent>
//             </MotionCard>
//           ))}
//         </div>
//         <div className="text-center mt-10">
//           <Button size="lg" variant="secondary" asChild>
//             <Link to="/events">See All Treks & Events</Link>
//           </Button>
//         </div>
//       </section>

//       {/* What We Do Section (unchanged) */}
//       <section className="bg-gradient-to-br from-forest-green/5 via-sky-blue/5 to-accent-yellow/5 py-16">
//         <div className="container mx-auto px-4">
//           <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">What We Offer</h2>
//           <p className="text-center text-muted-foreground mb-12 text-lg">Adventures tailored for everyone, from solo explorers to corporate teams.</p>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//             {whatWeDoItems.map((item, index) => (
//               <MotionCard
//                 key={item.title}
//                 className="text-center p-6 bg-background/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true, amount: 0.3 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//               >
//                 <div className="flex justify-center mb-4">{item.icon}</div>
//                 <CardTitle className="text-xl mb-2 text-secondary">{item.title}</CardTitle>
//                 <CardDescription>{item.description}</CardDescription>
//               </MotionCard>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Mini Map Section Placeholder (unchanged) */}
//       <section className="container mx-auto px-4 text-center">
//         <h2 className="text-3xl md:text-4xl font-bold mb-2 font-heading text-primary">Discover Our Trek Locations</h2>
//         <p className="text-muted-foreground mb-8 text-lg">Explore our curated trek routes across Maharashtra. (Interactive Map Coming Soon!)</p>
//         <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center shadow-lg">
//           <MapPin size={64} className="text-gray-400" />
//           <p className="ml-4 text-gray-500 text-xl">OpenStreetMap Integration Placeholder</p>
//         </div>
//       </section>

//       {/* Testimonials Carousel (unchanged) */}
//       <section className="py-16" style={{ backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.8), rgba(255,255,255,0.8)), url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%232E8B57\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}>
//         <div className="container mx-auto px-4">
//           <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Voices of Adventure</h2>
//           <p className="text-center text-muted-foreground mb-12 text-lg">Hear what our trekkers have to say about their experiences.</p>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {testimonials.map((testimonial, index) => (
//               <MotionCard
//                 key={testimonial.id}
//                 className="bg-white p-6 rounded-lg shadow-lg transform rotate-[-2deg] hover:rotate-0 transition-transform duration-300"
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.3 }}
//                 transition={{ duration: 0.5, delay: index * 0.15 }}
//               >
//                 <div className="relative w-full h-48 mb-4 bg-gray-100 p-2 border-4 border-white shadow-md">
//                   <img
//                     alt={`Testimonial by ${testimonial.name}`}
//                     className="w-full h-full object-cover"
//                     src="https://images.unsplash.com/photo-1644424235476-295f24d503d9" />
//                 </div>
//                 <Star className="text-accent-yellow mx-auto mb-2" fill="currentColor" size={24}/>
//                 <CardDescription className="text-center text-secondary mb-3 italic">"{testimonial.quote}"</CardDescription>
//                 <CardTitle className="text-lg text-center text-primary font-semibold">{testimonial.name}</CardTitle>
//               </MotionCard>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Collage of Trip Moments (unchanged) */}
//       <section className="container mx-auto px-4">
//         <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Captured Moments</h2>
//         <p className="text-center text-muted-foreground mb-10 text-lg">A glimpse into the unforgettable memories we've created together.</p>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {[
//             { alt: "Group photo on a mountain summit", src: "https://images.unsplash.com/photo-1614742663013-33230a10c733" },
//             { alt: "Bonfire at a campsite", src: "https://images.unsplash.com/photo-1541888946-b2586e3f5e3f" },
//             { alt: "Trekker crossing a stream", src: "https://images.unsplash.com/photo-1589182361026-6f7d0c3d9a1f" },
//             { alt: "Scenic valley view during a trek", src: "https://images.unsplash.com/photo-1506197603052-3afd96b12a80" },
//             { alt: "Team building activity outdoors", src: "https://images.unsplash.com/photo-1550953683-9b6d8a3d6f1a" },
//             { alt: "Waterfall rappel", src: "https://images.unsplash.com/photo-1588667634042-3e2b3e8e1a1a" },
//             { alt: "Sunrise view from a tent", src: "https://images.unsplash.com/photo-1533238685123-5e2a2b3c2e1b" },
//             { alt: "Close up of hiking boots on a trail", src: "https://images.unsplash.com/photo-1588667634042-3e2b3e8e1a1a" },
//           ].map((moment, index) => (
//             <motion.div
//               key={index}
//               className="relative aspect-square rounded-lg overflow-hidden shadow-lg group"
//               initial={{ opacity: 0, scale: 0.8 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true, amount: 0.2 }}
//               transition={{ duration: 0.5, delay: index * 0.05 }}
//             >
//               <img
//                 alt={moment.alt}
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                 src={moment.src} />
//               <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
//                 <p className="text-white text-sm p-2 text-center">{moment.alt}</p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* Why Choose Us Section (unchanged) */}
//       <section className="bg-secondary text-secondary-foreground py-16">
//         <div className="container mx-auto px-4">
//           <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-heading text-white">Why Trek with TreknBook?</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
//             {[
//               { icon: <Award className="w-12 h-12 text-accent-yellow" />, title: "Certified Guides", description: "Experienced and certified professionals ensuring your safety and enjoyment." },
//               { icon: <ShieldCheck className="w-12 h-12 text-accent-yellow" />, title: "Safety First", description: "We prioritize your well-being with top-notch safety standards and equipment." },
//               { icon: <TreePine className="w-12 h-12 text-accent-yellow" />, title: "Eco-Friendly", description: "Committed to responsible tourism and preserving nature's beauty." },
//             ].map((feature, index) => (
//                <motion.div
//                 key={feature.title}
//                 className="p-6"
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.5 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//               >
//                 <div className="flex justify-center mb-4">{feature.icon}</div>
//                 <h3 className="text-xl font-semibold mb-2 text-white font-heading">{feature.title}</h3>
//                 <p className="text-secondary-foreground/80">{feature.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default HomePage;













import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, MapPin, Users, Award, Star, Zap, ShieldCheck, TreePine, Sun, CloudRain, TrendingUp, Loader2, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionCard = motion(Card);

const whatWeDoItems = [
  { title: 'Treks', icon: <TrendingUp className="w-10 h-10 text-primary" />, description: 'Explore breathtaking trails and majestic forts.' },
  { title: 'Camping', icon: <TreePine className="w-10 h-10 text-primary" />, description: 'Sleep under the stars and enjoy campfire nights.' },
  { title: 'Corporate Tours', icon: <Users className="w-10 h-10 text-primary" />, description: 'Customized adventure outings for your team.' },
  { title: 'Team Building', icon: <Zap className="w-10 h-10 text-primary" />, description: 'Engaging activities to foster teamwork.' },
  { title: 'Social Events', icon: <Award className="w-10 h-10 text-primary" />, description: 'Fun and adventurous social gatherings.' },
];

const testimonials = [
  { id: 1, name: 'Aarav Patel', quote: 'An unforgettable experience! The guides were amazing and the views were stunning. Highly recommend Gadvede Trekkers!', imageSlug: 'happy hiker portrait' },
  { id: 2, name: 'Priya Sharma', quote: 'The corporate trek was perfectly organized. Our team had a fantastic time bonding in nature.', imageSlug: 'group of colleagues smiling outdoors' },
  { id: 3, name: 'Rohan Desai', quote: 'Camping under the stars was magical. Everything was well-managed, from food to safety.', imageSlug: 'person stargazing by a tent' },
];

const HomePage = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Define API URLs using the environment variable
  const BACKEND_BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;
  const API_EVENTS_URL = `${BACKEND_BASE_URL}/api/events`;

  useEffect(() => {
    const fetchActiveEvents = async () => {
      try {
        const response = await fetch(`${API_EVENTS_URL}?active=true`); // Use dynamic API_EVENTS_URL
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const activeAndFutureEvents = data
          .filter(event => new Date(event.date) >= new Date())
          .sort((a, b) => new Date(a.date) - new Date(b.date));

        setUpcomingEvents(activeAndFutureEvents.slice(0, 3));
      } catch (err) {
        setError(err.message);
        console.error("Failed to fetch upcoming events:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchActiveEvents();
  }, []);

  const getBadgeText = (event) => {
    const eventDate = new Date(event.date);
    const now = new Date();
    const diffTime = Math.abs(eventDate - now);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 7 && eventDate >= now) return '🚀 Last Chance!';
    if (event.price < 1000 && event.active) return '💰 Budget Friendly';
    if (event.category === 'Monsoon Special') return '🌧️ Monsoon Special';
    return '✨ New Adventure';
  };

  const getBadgeVariant = (event) => {
    const badgeText = getBadgeText(event);
    if (badgeText === '🚀 Last Chance!') return 'destructive';
    if (badgeText === '💰 Budget Friendly') return 'secondary';
    if (badgeText === '🌧️ Monsoon Special') return 'default';
    return 'default';
  };


  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      <section className="relative h-[70vh] md:h-[85vh] flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img
          alt="Majestic mountain range at sunset for hero background"
          className="absolute inset-0 w-full h-full object-cover object-center"
          src="https://images.unsplash.com/photo-1517596291543-173880b2fe63" />
        <motion.div
          className="relative z-20 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-heading mb-4 drop-shadow-xl">
            Gadvede Trekkers
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-medium mb-8 drop-shadow-lg">
            Where Every Trail Leads to a Story
          </p>
          <Button size="lg" className="bg-accent-yellow text-black hover:bg-accent-yellow/90 text-lg px-8 py-6 rounded-full shadow-xl transform hover:scale-105 transition-transform animate-pulse-glow" asChild>
            <Link to="/treks">
              Explore Adventures <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
        <div
          className="absolute bottom-0 left-0 right-0 h-1/4 sm:h-1/3 z-10"
          style={{
            backgroundImage: "url(\"data:image/svg+xml;charset=utf8,%3Csvg viewBox='0 0 1440 320' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='%23ffffff' fill-opacity='1' d='M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,245.3C672,267,768,277,864,256C960,235,1056,181,1152,160C1248,139,1344,149,1392,154.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'%3E%3C/path%3E%3C/svg%3E\")",
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'bottom'
          }}
        ></div>
      </section>

      {/* Upcoming Treks & Events Slider (now dynamic) */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Upcoming Adventures</h2>
        <p className="text-center text-muted-foreground mb-10 text-lg">Don't miss out on these exciting journeys!</p>

        {isLoading && (
          <div className="flex justify-center items-center py-10">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <p className="ml-3 text-lg text-muted-foreground">Loading upcoming events...</p>
          </div>
        )}
        {error && (
          <div className="text-center text-red-500 py-10">
            <p>Error: {error}</p>
            <p>Could not load upcoming events. Please try again later.</p>
          </div>
        )}
        {!isLoading && !error && upcomingEvents.length === 0 && (
          <p className="col-span-full text-center text-muted-foreground py-10 text-lg">No upcoming active events at the moment. Check back soon!</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingEvents.map((event, index) => (
            <MotionCard
              key={event.id}
              className="group overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 border-2 border-transparent hover:border-primary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative h-56">
                <img
                  alt={event.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src={event.imageUrl || "https://images.unsplash.com/photo-1651932733903-cece45add6ff"}
                />
                <Badge variant={getBadgeVariant(event)} className="absolute top-3 right-3 text-xs">{getBadgeText(event)}</Badge>
              </div>
              <CardContent className="p-6">
                <CardTitle className="text-xl mb-2 group-hover:text-accent-yellow transition-colors">{event.name}</CardTitle>
                <div className="flex justify-between text-sm text-muted-foreground mb-1">
                  <span>₹{event.price ? event.price.toFixed(2) : 'N/A'}</span>
                  <span className="flex items-center"><Clock size={14} className="mr-1"/>{event.duration || 'N/A'}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground mb-3">
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                  <span className="flex items-center"><MapPin size={14} className="mr-1"/>{event.location}</span>
                </div>
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground" asChild>
                  <Link to={`/events/${event.id}`}>View Details <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </MotionCard>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button size="lg" variant="secondary" asChild>
            <Link to="/events">See All Treks & Events</Link>
          </Button>
        </div>
      </section>

      {/* What We Do Section (unchanged) */}
      <section className="bg-gradient-to-br from-forest-green/5 via-sky-blue/5 to-accent-yellow/5 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">What We Offer</h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">Adventures tailored for everyone, from solo explorers to corporate teams.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whatWeDoItems.map((item, index) => (
              <MotionCard
                key={item.title}
                className="text-center p-6 bg-background/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex justify-center mb-4">{item.icon}</div>
                <CardTitle className="text-xl mb-2 text-secondary">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </MotionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Map Section Placeholder (unchanged) */}
      <section className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 font-heading text-primary">Discover Our Trek Locations</h2>
        <p className="text-muted-foreground mb-8 text-lg">Explore our curated trek routes across Maharashtra. (Interactive Map Coming Soon!)</p>
        <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center shadow-lg">
          <MapPin size={64} className="text-gray-400" />
          <p className="ml-4 text-gray-500 text-xl">OpenStreetMap Integration Placeholder</p>
        </div>
      </section>

      {/* Testimonials Carousel (unchanged) */}
      <section className="py-16" style={{ backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.8), rgba(255,255,255,0.8)), url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%232E8B57\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Voices of Adventure</h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">Hear what our trekkers have to say about their experiences.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <MotionCard
                key={testimonial.id}
                className="bg-white p-6 rounded-lg shadow-lg transform rotate-[-2deg] hover:rotate-0 transition-transform duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="relative w-full h-48 mb-4 bg-gray-100 p-2 border-4 border-white shadow-md">
                  <img
                    alt={`Testimonial by ${testimonial.name}`}
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1644424235476-295f24d503d9" />
                </div>
                <Star className="text-accent-yellow mx-auto mb-2" fill="currentColor" size={24}/>
                <CardDescription className="text-center text-secondary mb-3 italic">"{testimonial.quote}"</CardDescription>
                <CardTitle className="text-lg text-center text-primary font-semibold">{testimonial.name}</CardTitle>
              </MotionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Collage of Trip Moments (unchanged) */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Captured Moments</h2>
        <p className="text-center text-muted-foreground mb-10 text-lg">A glimpse into the unforgettable memories we've created together.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { alt: "Group photo on a mountain summit", src: "https://images.unsplash.com/photo-1614742663013-33230a10c733" },
            { alt: "Bonfire at a campsite", src: "https://images.unsplash.com/photo-1541888946-b2586e3f5e3f" },
            { alt: "Trekker crossing a stream", src: "https://images.unsplash.com/photo-1589182361026-6f7d0c3d9a1f" },
            { alt: "Scenic valley view during a trek", src: "https://images.unsplash.com/photo-1506197603052-3afd96b12a80" },
            { alt: "Team building activity outdoors", src: "https://images.unsplash.com/photo-1550953683-9b6d8a3d6f1a" },
            { alt: "Waterfall rappel", src: "https://images.unsplash.com/photo-1588667634042-3e2b3e8e1a1a" },
            { alt: "Sunrise view from a tent", src: "https://images.unsplash.com/photo-1533238685123-5e2a2b3c2e1b" },
            { alt: "Close up of hiking boots on a trail", src: "https://images.unsplash.com/photo-1588667634042-3e2b3e8e1a1a" },
          ].map((moment, index) => (
            <motion.div
              key={index}
              className="relative aspect-square rounded-lg overflow-hidden shadow-lg group"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <img
                alt={moment.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={moment.src}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <p className="text-white text-sm p-2 text-center">{moment.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section (unchanged) */}
      <section className="bg-secondary text-secondary-foreground py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-heading text-white">Why Trek with Gadvede?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: <Award className="w-12 h-12 text-accent-yellow" />, title: "Certified Guides", description: "Experienced and certified professionals ensuring your safety and enjoyment." },
              { icon: <ShieldCheck className="w-12 h-12 text-accent-yellow" />, title: "Safety First", description: "We prioritize your well-being with top-notch safety standards and equipment." },
              { icon: <TreePine className="w-12 h-12 text-accent-yellow" />, title: "Eco-Friendly", description: "Committed to responsible tourism and preserving nature's beauty." },
            ].map((feature, index) => (
               <motion.div
                key={feature.title}
                className="p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-white font-heading">{feature.title}</h3>
                <p className="text-secondary-foreground/80">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;