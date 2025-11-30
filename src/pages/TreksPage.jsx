

// import React, { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { MapPin, CalendarDays, Clock, Tag, Search, Filter, List, Map as MapIcon, Star, Loader2 } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Link } from 'react-router-dom';

// const categories = ['All', 'Fort', 'Waterfall', 'Peak', 'Corporate', 'Camping', 'Other'];
// const difficulties = ['All', 'Easy', 'Moderate', 'Difficult', 'Challenging'];

// const TreksPage = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const [selectedDifficulty, setSelectedDifficulty] = useState('All');
//   const [viewMode, setViewMode] = useState('List');

//   const [backendTreks, setBackendTreks] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const API_BASE_URL = 'http://localhost:9090/api/events';

//   const fetchTreks = async (nameFilter = '', categoryFilter = '', difficultyFilter = '') => {
//     setIsLoading(true);
//     setError(null);

//     const url = new URL(API_BASE_URL);

//     if (nameFilter) url.searchParams.append('name', nameFilter);
//     if (categoryFilter && categoryFilter !== 'All') url.searchParams.append('category', categoryFilter);
//     if (difficultyFilter && difficultyFilter !== 'All') url.searchParams.append('difficulty', difficultyFilter);

//     try {
//       const response = await fetch(url.href);
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }
//       const data = await response.json();
//       setBackendTreks(data);
//     } catch (err) {
//       setError(err.message);
//       console.error("Failed to fetch treks:", err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTreks(searchTerm, selectedCategory, selectedDifficulty);
//   }, []);

//   const applyFilters = () => {
//     fetchTreks(searchTerm, selectedCategory, selectedDifficulty);
//   };

//   const clearFilters = () => {
//     setSearchTerm('');
//     setSelectedCategory('All');
//     setSelectedDifficulty('All');
//     fetchTreks('', 'All', 'All');
//   };

//   const getBadgeVariant = (trek) => {
//     const eventDate = new Date(trek.date);
//     const now = new Date();
//     const diffTime = Math.abs(eventDate - now);
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

//     if (trek.active && diffDays <= 7 && eventDate >= now) return 'destructive';
//     if (trek.active && trek.price < 1000) return 'secondary';
//     if (trek.active && eventDate.getMonth() >= 6 && eventDate.getMonth() <= 9) return 'default'; // Monsoon (July-Oct)
//     if (!trek.active) return 'outline';
//     return 'default';
//   };

//   const getBadgeText = (trek) => {
//     const eventDate = new Date(trek.date);
//     const now = new Date();
//     const diffTime = Math.abs(eventDate - now);
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

//     if (trek.active && diffDays <= 7 && eventDate >= now) return '🚀 Last Chance!';
//     if (trek.active && trek.price < 1000) return '💰 Budget Friendly';
//     if (trek.active && eventDate.getMonth() >= 6 && eventDate.getMonth() <= 9) return '🌧️ Monsoon Special';
//     if (!trek.active) return '🔴 Inactive';
//     return '✨ Adventure';
//   };


//   return (
//     <div className="container mx-auto px-4 py-8">
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//       >
//         <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-4 font-heading text-primary">
//           Find Your Next Adventure
//         </h1>
//         <p className="text-center text-muted-foreground mb-10 text-lg max-w-2xl mx-auto">
//           Explore a wide range of treks and expeditions. Filter by category, difficulty, or search for your dream trek.
//         </p>
//       </motion.div>

//       {/* Filters and Search */}
//       <motion.div
//         className="mb-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl shadow-lg border border-gray-200"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.2 }}
//       >
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
//           <div className="relative">
//             <Label htmlFor="search" className="text-sm font-medium text-gray-700 mb-1 block">Search Treks</Label>
//             <Input
//               id="search"
//               type="text"
//               placeholder="E.g., Rajgad, Kalsubai..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               onKeyPress={(e) => { if (e.key === 'Enter') applyFilters(); }}
//               className="pl-10 bg-white"
//             />
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 mt-3 h-5 w-5 text-gray-400" />
//           </div>

//           {/* Category Filter - NOW FUNCTIONAL */}
//           <div>
//             <Label htmlFor="category" className="text-sm font-medium text-gray-700 mb-1 block">Category</Label>
//             <Select value={selectedCategory} onValueChange={setSelectedCategory}>
//               <SelectTrigger id="category" className="w-full bg-white">
//                 <SelectValue placeholder="Select category" />
//               </SelectTrigger>
//               <SelectContent>
//                 {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
//               </SelectContent>
//             </Select>
//           </div>

//           {/* Difficulty Filter - NOW FUNCTIONAL */}
//           <div>
//             <Label htmlFor="difficulty" className="text-sm font-medium text-gray-700 mb-1 block">Difficulty</Label>
//             <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
//               <SelectTrigger id="difficulty" className="w-full bg-white">
//                 <SelectValue placeholder="Select difficulty" />
//               </SelectTrigger>
//               <SelectContent>
//                 {difficulties.map(diff => <SelectItem key={diff} value={diff}>{diff}</SelectItem>)}
//               </SelectContent>
//             </Select>
//           </div>

//           <div className="flex space-x-2">
//             <Button onClick={applyFilters} variant={'default'} className="w-full">
//               <Search className="mr-2 h-4 w-4" /> Apply Filters
//             </Button>
//             <Button onClick={clearFilters} variant={'outline'} className="w-full">
//               <Filter className="mr-2 h-4 w-4" /> Clear Filters
//             </Button>
//           </div>
//         </div>
//       </motion.div>

//       {/* Trek Listings / Map View */}
//       {viewMode === 'List' ? (
//         <AnimatePresence>
//           {isLoading && (
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex justify-center items-center py-10 col-span-full">
//               <Loader2 className="w-12 h-12 text-primary animate-spin" />
//               <p className="ml-3 text-lg text-muted-foreground">Loading treks...</p>
//             </motion.div>
//           )}
//           {error && (
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-red-500 py-10 col-span-full">
//               <p>Error: {error}</p>
//               <p>Could not load treks. Please try again later.</p>
//             </motion.div>
//           )}
//           {!isLoading && !error && backendTreks.length === 0 ? (
//             <motion.p
//               layout
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="col-span-full text-center text-muted-foreground py-10 text-lg"
//             >
//               No treks match your current filters. Try adjusting your search!
//             </motion.p>
//           ) : (
//             <motion.div
//               layout
//               className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//             >
//               {backendTreks.map((trek, index) => (
//                 <motion.div
//                   key={trek.id}
//                   layout
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.9 }}
//                   transition={{ duration: 0.3, delay: index * 0.05 }}
//                   className="relative group"
//                 >
//                   <Card className="h-full flex flex-col overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out border-2 border-transparent hover:border-primary transform hover:-translate-y-1">
//                     <div className="relative h-56 overflow-hidden">
//                       <img
//                         alt={trek.name}
//                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                         src={trek.imageUrl || "https://images.unsplash.com/photo-1563602476-5aaef536b21e"}
//                       />
//                       <Badge variant={getBadgeVariant(trek)} className="absolute top-3 right-3 shadow-md">{getBadgeText(trek)}</Badge>
//                       <div className="absolute bottom-3 left-3 bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center">
//                         <Star className="w-3 h-3 mr-1 text-yellow-400" fill="currentColor" /> {trek.difficulty || 'N/A'}
//                       </div>
//                     </div>
//                     <CardHeader className="pb-2">
//                       <CardTitle className="text-xl group-hover:text-accent-yellow transition-colors">{trek.name}</CardTitle>
//                     </CardHeader>
//                     <CardContent className="flex-grow">
//                       {/* REMOVED DESCRIPTION FROM HERE */}
//                       <div className="space-y-1 text-sm text-gray-700">
//                         <p className="flex items-center"><Tag size={14} className="mr-2 text-primary" /> ₹{trek.price ? trek.price.toFixed(2) : 'N/A'} per person</p>
//                         <p className="flex items-center"><CalendarDays size={14} className="mr-2 text-primary" /> {new Date(trek.date).toLocaleDateString()}</p>
//                         <p className="flex items-center"><Clock size={14} className="mr-2 text-primary" /> {trek.duration || 'N/A'}</p>
//                         <p className="flex items-center"><MapPin size={14} className="mr-2 text-primary" /> {trek.location}</p>
//                       </div>
//                     </CardContent>
//                     <div className="p-4 pt-0">
//                       <Button className="w-full bg-primary hover:bg-primary/90" asChild>
//                         <Link to={`/events/${trek.id}`}>View Details & Book</Link>
//                       </Button>
//                     </div>
//                   </Card>
//                 </motion.div>
//               ))}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       ) : (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="h-[60vh] bg-gray-200 rounded-lg flex flex-col items-center justify-center shadow-inner"
//         >
//           <MapIcon size={64} className="text-gray-400 mb-4" />
//           <h3 className="text-2xl font-semibold text-gray-600 mb-2">Interactive Map View</h3>
//           <p className="text-gray-500">This feature is under construction. Soon you'll be able to see treks on a map!</p>
//           {backendTreks.length > 0 && <p className="text-sm text-gray-500 mt-2">({backendTreks.length} treks match your current filters)</p>}
//         </motion.div>
//       )}
//     </div>
//   );
// };

// export default TreksPage;




import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, CalendarDays, Clock, Tag, Search, Filter, List, Map as MapIcon, Star, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const categories = ['All', 'Fort', 'Waterfall', 'Peak', 'Corporate', 'Camping', 'Other'];
const difficulties = ['All', 'Easy', 'Moderate', 'Difficult', 'Challenging'];

const TreksPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [viewMode, setViewMode] = useState('List');

  const [backendTreks, setBackendTreks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Define API URLs using the environment variable
  const BACKEND_BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;
  const API_EVENTS_URL = `${BACKEND_BASE_URL}/api/events`;

  const fetchTreks = async (nameFilter = '', categoryFilter = '', difficultyFilter = '') => {
    setIsLoading(true);
    setError(null);

    const url = new URL(API_EVENTS_URL); // Use dynamic API_EVENTS_URL

    if (nameFilter) url.searchParams.append('name', nameFilter);
    if (categoryFilter && categoryFilter !== 'All') url.searchParams.append('category', categoryFilter);
    if (difficultyFilter && difficultyFilter !== 'All') url.searchParams.append('difficulty', difficultyFilter);

    try {
      const response = await fetch(url.href);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setBackendTreks(data);
    } catch (err) {
      setError(err.message);
      console.error("Failed to fetch treks:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTreks(searchTerm, selectedCategory, selectedDifficulty);
  }, []);

  const applyFilters = () => {
    fetchTreks(searchTerm, selectedCategory, selectedDifficulty);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
    fetchTreks('', 'All', 'All');
  };

  const getBadgeVariant = (trek) => {
    const eventDate = new Date(trek.date);
    const now = new Date();
    const diffTime = Math.abs(eventDate - now);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (trek.active && diffDays <= 7 && eventDate >= now) return 'destructive';
    if (trek.active && trek.price < 1000) return 'secondary';
    if (trek.active && eventDate.getMonth() >= 6 && eventDate.getMonth() <= 9) return 'default'; // Monsoon (July-Oct)
    if (!trek.active) return 'outline';
    return 'default';
  };

  const getBadgeText = (trek) => {
    const eventDate = new Date(trek.date);
    const now = new Date();
    const diffTime = Math.abs(eventDate - now);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (trek.active && diffDays <= 7 && eventDate >= now) return '🚀 Last Chance!';
    if (trek.active && trek.price < 1000) return '💰 Budget Friendly';
    if (trek.active && eventDate.getMonth() >= 6 && eventDate.getMonth() <= 9) return '🌧️ Monsoon Special';
    if (!trek.active) return '🔴 Inactive';
    return '✨ Adventure';
  };


  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-4 font-heading text-primary">
          Find Your Next Adventure
        </h1>
        <p className="text-center text-muted-foreground mb-10 text-lg max-w-2xl mx-auto">
          Explore a wide range of treks and expeditions. Filter by category, difficulty, or search for your dream trek.
        </p>
      </motion.div>

      {/* Filters and Search */}
      <motion.div
        className="mb-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl shadow-lg border border-gray-200"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
          <div className="relative">
            <Label htmlFor="search" className="text-sm font-medium text-gray-700 mb-1 block">Search Treks</Label>
            <Input
              id="search"
              type="text"
              placeholder="E.g., Rajgad, Kalsubai..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => { if (e.key === 'Enter') applyFilters(); }}
              className="pl-10 bg-white"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 mt-3 h-5 w-5 text-gray-400" />
          </div>

          {/* Category Filter - NOW FUNCTIONAL */}
          <div>
            <Label htmlFor="category" className="text-sm font-medium text-gray-700 mb-1 block">Category</Label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger id="category" className="w-full bg-white">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {/* Difficulty Filter - NOW FUNCTIONAL */}
          <div>
            <Label htmlFor="difficulty" className="text-sm font-medium text-gray-700 mb-1 block">Difficulty</Label>
            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger id="difficulty" className="w-full bg-white">
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent>
                {difficulties.map(diff => <SelectItem key={diff} value={diff}>{diff}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="flex space-x-2">
            <Button onClick={applyFilters} variant={'default'} className="w-full">
              <Search className="mr-2 h-4 w-4" /> Apply Filters
            </Button>
            <Button onClick={clearFilters} variant={'outline'} className="w-full">
              <Filter className="mr-2 h-4 w-4" /> Clear Filters
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Trek Listings / Map View */}
      {viewMode === 'List' ? (
        <AnimatePresence>
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex justify-center items-center py-10 col-span-full">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <p className="ml-3 text-lg text-muted-foreground">Loading treks...</p>
            </motion.div>
          )}
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-red-500 py-10 col-span-full">
              <p>Error: {error}</p>
              <p>Could not load treks. Please try again later.</p>
            </motion.div>
          )}
          {!isLoading && !error && backendTreks.length === 0 ? (
            <motion.p
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="col-span-full text-center text-muted-foreground py-10 text-lg"
            >
              No treks match your current filters. Try adjusting your search!
            </motion.p>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {backendTreks.map((trek, index) => (
                <motion.div
                  key={trek.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="relative group"
                >
                  <Card className="h-full flex flex-col overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out border-2 border-transparent hover:border-primary transform hover:-translate-y-1">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        alt={trek.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        src={trek.imageUrl || "https://images.unsplash.com/photo-1563602476-5aaef536b21e"}
                      />
                      <Badge variant={getBadgeVariant(trek)} className="absolute top-3 right-3 shadow-md">{getBadgeText(trek)}</Badge>
                      <div className="absolute bottom-3 left-3 bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center">
                        <Star className="w-3 h-3 mr-1 text-yellow-400" fill="currentColor" /> {trek.difficulty || 'N/A'}
                      </div>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-xl group-hover:text-accent-yellow transition-colors">{trek.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <div className="space-y-1 text-sm text-gray-700">
                        <p className="flex items-center"><Tag size={14} className="mr-2 text-primary" /> ₹{trek.price ? trek.price.toFixed(2) : 'N/A'} per person</p>
                        <p className="flex items-center"><CalendarDays size={14} className="mr-2 text-primary" /> {new Date(trek.date).toLocaleDateString()}</p>
                        <p className="flex items-center"><Clock size={14} className="mr-2 text-primary" /> {trek.duration || 'N/A'}</p>
                        <p className="flex items-center"><MapPin size={14} className="mr-2 text-primary" /> {trek.location}</p>
                      </div>
                    </CardContent>
                    <div className="p-4 pt-0">
                      <Button className="w-full bg-primary hover:bg-primary/90" asChild>
                        <Link to={`/events/${trek.id}`}>View Details & Book</Link>
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="h-[60vh] bg-gray-200 rounded-lg flex flex-col items-center justify-center shadow-inner"
        >
          <MapIcon size={64} className="text-gray-400 mb-4" />
          <h3 className="text-2xl font-semibold text-gray-600 mb-2">Interactive Map View</h3>
          <p className="text-gray-500">This feature is under construction. Soon you'll be able to see treks on a map!</p>
          {backendTreks.length > 0 && <p className="text-sm text-gray-500 mt-2">({backendTreks.length} treks match your current filters)</p>}
        </motion.div>
      )}
    </div>
  );
};

export default TreksPage;