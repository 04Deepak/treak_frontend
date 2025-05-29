
    import React, { useState } from 'react';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { Button } from '@/components/ui/button';
    import { Badge } from '@/components/ui/badge';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label'; // Correct import for Label
    import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
    import { MapPin, CalendarDays, Clock, Tag, Search, Filter, List, Map as MapIcon, Star } from 'lucide-react';
    import { motion, AnimatePresence } from 'framer-motion';
    import { Link } from 'react-router-dom';

    const trekData = [
      { id: 'rajgad', name: 'Rajgad Fort Trek', price: '1200', dates: 'July 15-16, Aug 5-6', duration: '2 Days', location: 'Pune', category: 'Fort', difficulty: 'Moderate', imageSlug: 'ancient fort on a lush green hill', details: 'Historic fort offering panoramic views and challenging climbs.', popular: true, deal: '10% Off Early Bird', monsoon: false },
      { id: 'kalsubai', name: 'Kalsubai Peak Trek', price: '1500', dates: 'July 22-23, Aug 12-13', duration: '2 Days', location: 'Igatpuri', category: 'Peak', difficulty: 'Difficult', imageSlug: 'highest peak in maharashtra', details: 'Conquer the highest peak in Maharashtra for breathtaking sunrise views.', popular: true, deal: null, monsoon: true },
      { id: 'devkund', name: 'Devkund Waterfall Trek', price: '900', dates: 'July 29, Aug 19', duration: '1 Day', location: 'Tamhini Ghat', category: 'Waterfall', difficulty: 'Easy', imageSlug: 'secluded waterfall amidst dense forest', details: 'Discover a hidden gem, a plunge waterfall into a crystal clear pond.', popular: false, deal: null, monsoon: true },
      { id: 'lohagad', name: 'Lohagad Fort Trek', price: '800', dates: 'July 8-9, Aug 26-27', duration: '1 Day', location: 'Lonavala', category: 'Fort', difficulty: 'Easy', imageSlug: 'iron fort near lonavala', details: 'An easy trek to a historic fort, perfect for beginners and families.', popular: false, deal: 'Family Pack Discount', monsoon: true },
      { id: 'harishchandragad', name: 'Harishchandragad Trek', price: '1800', dates: 'Sept 2-3, Sept 16-17', duration: '2 Days', location: 'Ahmednagar', category: 'Fort', difficulty: 'Difficult', imageSlug: 'konkan kada cliff', details: 'Challenging trek famous for Konkan Kada and ancient temples.', popular: true, deal: null, monsoon: false },
      { id: 'visapur', name: 'Visapur Fort Trek', price: '850', dates: 'July 1, Aug 20', duration: '1 Day', location: 'Lonavala', category: 'Fort', difficulty: 'Moderate', imageSlug: 'waterfall trail on visapur fort', details: 'Known for its waterfall trail during monsoon, a unique experience.', popular: false, deal: null, monsoon: true },
    ];

    const categories = ['All', 'Fort', 'Waterfall', 'Peak', 'Corporate'];
    const difficulties = ['All', 'Easy', 'Moderate', 'Difficult'];

    const TreksPage = () => {
      const [searchTerm, setSearchTerm] = useState('');
      const [selectedCategory, setSelectedCategory] = useState('All');
      const [selectedDifficulty, setSelectedDifficulty] = useState('All');
      const [viewMode, setViewMode] = useState('List'); // List or Map

      const filteredTreks = trekData.filter(trek => {
        return (
          trek.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
          (selectedCategory === 'All' || trek.category === selectedCategory) &&
          (selectedDifficulty === 'All' || trek.difficulty === selectedDifficulty)
        );
      });
      
      const getBadgeVariant = (trek) => {
        if (trek.popular) return 'hot';
        if (trek.deal) return 'deal';
        if (trek.monsoon) return 'monsoon';
        return 'default';
      };
      
      const getBadgeText = (trek) => {
        if (trek.popular) return '🔥 Popular';
        if (trek.deal) return `🎉 ${trek.deal}`;
        if (trek.monsoon && !trek.deal && !trek.popular) return '🌧️ Monsoon';
        return null;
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
                  className="pl-10 bg-white"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 mt-3 h-5 w-5 text-gray-400" />
              </div>
              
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
                <Button onClick={() => setViewMode('List')} variant={viewMode === 'List' ? 'default' : 'outline'} className="w-full">
                  <List className="mr-2 h-4 w-4" /> List View
                </Button>
                <Button onClick={() => setViewMode('Map')} variant={viewMode === 'Map' ? 'default' : 'outline'} className="w-full">
                  <MapIcon className="mr-2 h-4 w-4" /> Map View
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Trek Listings / Map View */}
          {viewMode === 'List' ? (
            <AnimatePresence>
              <motion.div 
                layout 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredTreks.length > 0 ? filteredTreks.map((trek, index) => (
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
                         src="https://images.unsplash.com/photo-1563602476-5aaef536b21e" />
                        {getBadgeText(trek) && 
                          <Badge variant={getBadgeVariant(trek)} className="absolute top-3 right-3 shadow-md">{getBadgeText(trek)}</Badge>
                        }
                         <div className="absolute bottom-3 left-3 bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center">
                          <Star className="w-3 h-3 mr-1 text-yellow-400" fill="currentColor" /> {trek.difficulty}
                        </div>
                      </div>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-xl group-hover:text-accent-yellow transition-colors">{trek.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <p className="text-sm text-muted-foreground mb-3 h-12 overflow-hidden">{trek.details}</p>
                        <div className="space-y-1 text-sm text-gray-700">
                          <p className="flex items-center"><Tag size={14} className="mr-2 text-primary" /> ₹{trek.price} per person</p>
                          <p className="flex items-center"><CalendarDays size={14} className="mr-2 text-primary" /> {trek.dates}</p>
                          <p className="flex items-center"><Clock size={14} className="mr-2 text-primary" /> {trek.duration}</p>
                          <p className="flex items-center"><MapPin size={14} className="mr-2 text-primary" /> {trek.location}</p>
                        </div>
                      </CardContent>
                      <div className="p-4 pt-0">
                        <Button className="w-full bg-primary hover:bg-primary/90" asChild>
                           <Link to={`/treks/${trek.id}`}>View Details & Book</Link>
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                )) : (
                  <motion.p 
                    layout 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="col-span-full text-center text-muted-foreground py-10 text-lg"
                  >
                    No treks match your current filters. Try adjusting your search!
                  </motion.p>
                )}
              </motion.div>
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
              {filteredTreks.length > 0 && <p className="text-sm text-gray-500 mt-2">({filteredTreks.length} treks match your current filters)</p>}
            </motion.div>
          )}
        </div>
      );
    };
    
    export default TreksPage;
  