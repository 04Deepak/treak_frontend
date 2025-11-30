
    import React from 'react';
    import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
    import { Button } from '@/components/ui/button';
    import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
    import { Badge } from '@/components/ui/badge';
    import { Users, CalendarDays, Heart, MessageSquare, UploadCloud, Award } from 'lucide-react';
    import { motion } from 'framer-motion';
    import { Link } from 'react-router-dom';

    const MotionCard = motion(Card); // Define MotionCard

    const socialEvents = [
      { id: 1, name: 'Monsoon Photowalk & Chai', date: 'August 5th', imageSlug: 'group taking photos in rain', description: 'Capture the beauty of monsoon followed by hot chai and snacks.' },
      { id: 2, name: 'Stargazing Night at a Dark Sky Location', date: 'September 9th', imageSlug: 'telescope pointing at starry sky', description: 'Explore constellations and planets with expert guidance.' },
      { id: 3, name: 'Adventure Film Screening', date: 'October 14th', imageSlug: 'outdoor movie screening setup', description: 'Watch inspiring adventure films under the open sky.' },
    ];

    const ugcItems = [
      { id: 1, user: 'AdventureSeeker_Riya', imageSlug: 'girl posing on a mountain top', caption: 'Conquered another peak with TreknBook Trekkers! #AdventureTime' },
      { id: 2, user: 'WildernessExplorer_Alok', imageSlug: 'drone shot of a lush green valley', caption: 'Lost in nature, found myself. Thanks for the amazing trek!'},
      { id: 3, user: 'TrailBlazer_Pooja', imageSlug: 'friends laughing around a campfire', caption: 'Campfire stories and new friends. Best weekend ever!'},
      { id: 4, user: 'MountainMan_Vikram', imageSlug: 'close up of hiking boots on a rocky path', caption: 'These boots have seen some views! Thanks TreknBook!'},
    ];
    
    const loyaltyTiers = [
        { name: "Trailblazer", treks: "1-4 Treks", icon: <Award size={24} className="text-yellow-600" />, description: "Welcome to the tribe! Enjoy early bird notifications." },
        { name: "Peak Conqueror", treks: "5-9 Treks", icon: <Award size={24} className="text-slate-400" />, description: "You're a regular! Get 5% off on select treks." },
        { name: "Mountain Maestro", treks: "10+ Treks", icon: <Award size={24} className="text-amber-400" />, description: "Legend status! Unlock exclusive merch & 10% off." },
    ];

    const CommunityPage = () => {
      return (
        <div className="space-y-16 md:space-y-24 pb-16">
          <motion.section 
            className="bg-gradient-to-br from-sky-blue to-forest-green text-white py-20 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="container mx-auto px-4">
              <Users size={64} className="mx-auto mb-4 text-accent-yellow" />
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-heading">Join Our Tribe</h1>
              <p className="text-lg md:text-xl max-w-3xl mx-auto">
                Connect with fellow adventurers, share your stories, and be part of a vibrant community passionate about the great outdoors.
              </p>
            </div>
          </motion.section>

          {/* Social Events Calendar */}
          <section className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Upcoming Social Events</h2>
            <p className="text-center text-muted-foreground mb-10 text-lg">More than just treks - join us for fun and engaging community events!</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {socialEvents.map((event, index) => (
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
                     src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                  </div>
                  <CardContent className="p-6">
                    <CardTitle className="text-xl mb-2 group-hover:text-accent-yellow transition-colors">{event.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mb-1 flex items-center"><CalendarDays size={14} className="mr-2 text-primary"/>{event.date}</p>
                    <CardDescription className="text-sm text-muted-foreground mb-3">{event.description}</CardDescription>
                    <Button variant="secondary" className="w-full" asChild>
                      <Link to={`/events/social/${event.id}`}>Learn More & RSVP</Link>
                    </Button>
                  </CardContent>
                </MotionCard>
              ))}
            </div>
          </section>
          
          {/* "Trek with Us Again" Loyalty Tracker Placeholder */}
          <section className="bg-gray-100 py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Loyalty Rewards</h2>
              <p className="text-center text-muted-foreground mb-10 text-lg">We value our community! The more you trek, the more you get.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {loyaltyTiers.map((tier, index) => (
                  <MotionCard 
                    key={tier.name} 
                    className="p-6 text-center bg-white shadow-lg"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="flex justify-center mb-4">{tier.icon}</div>
                    <h3 className="text-xl font-semibold text-secondary mb-1">{tier.name}</h3>
                    <Badge variant="outline" className="mb-3">{tier.treks}</Badge>
                    <p className="text-sm text-muted-foreground">{tier.description}</p>
                  </MotionCard>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button asChild>
                  <Link to="/profile/rewards">Check Your Status (Coming Soon)</Link>
                </Button>
              </div>
            </div>
          </section>


          {/* Volunteer for Clean-up Drives */}
          <section className="container mx-auto px-4 text-center">
            <Heart size={48} className="mx-auto mb-4 text-red-500" />
            <h2 className="text-3xl md:text-4xl font-bold mb-3 font-heading text-primary">Give Back to Nature</h2>
            <p className="text-muted-foreground mb-6 text-lg max-w-2xl mx-auto">
              Join our eco-initiatives and help us keep the trails clean and green. Be a part of something bigger.
            </p>
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground" asChild>
              <Link to="/volunteer">
                Volunteer for Clean-up Drives <Heart size={18} className="ml-2" />
              </Link>
            </Button>
          </section>

          {/* Showcase UGC (User-Generated Content) */}
          <section className="py-16" style={{ backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%2300aeef\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}>
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Your Adventures, Your Stories</h2>
              <p className="text-center text-muted-foreground mb-10 text-lg">Shared by our amazing community. Tag us @TreknBookTrekkers or use #TreknBookStories!</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {ugcItems.map((item, index) => (
                   <MotionCard 
                    key={item.id} 
                    className="overflow-hidden group shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <div className="relative aspect-square">
                      <img 
                        alt={`User generated content by ${item.user}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                       src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                        <p className="text-white text-xs font-semibold">{item.user}</p>
                        <p className="text-gray-200 text-xs truncate">{item.caption}</p>
                      </div>
                    </div>
                  </MotionCard>
                ))}
              </div>
              <div className="text-center mt-10">
                <Button size="lg" className="bg-accent-yellow text-black hover:bg-accent-yellow/80" asChild>
                  <Link to="/submit-story">
                    <UploadCloud size={20} className="mr-2" /> Share Your Story
                  </Link>
                </Button>
              </div>
              <p className="text-center text-muted-foreground mt-4 text-sm"> (Instagram Wall / Upload Feature Coming Soon)</p>
            </div>
          </section>
        </div>
      );
    };

    export default CommunityPage;
  