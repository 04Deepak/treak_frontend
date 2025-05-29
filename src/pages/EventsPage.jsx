
    import React from 'react';
    import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Textarea } from '@/components/ui/textarea';
    import { Label } from '@/components/ui/label';
    import { Tent, Users, Building, Flame as Grill, Star, Send } from 'lucide-react'; // Grill is an alias for Flame
    import { motion } from 'framer-motion';
    import { useToast } from '@/components/ui/use-toast';
    import { Link } from 'react-router-dom';

    const MotionCard = motion(Card); // Define MotionCard

    const pastEvents = [
      { id: 1, title: 'Lakeside Camping at Pawna', imageSlug: 'tents by a lake at sunset', description: 'Stargazing, bonfire, and BBQ by the serene Pawna Lake.'},
      { id: 2, title: 'Corporate Adventure at Tamhini', imageSlug: 'team building activities in a forest', description: 'Customized team building activities and nature trails.'},
      { id: 3, title: 'New Year Eve Forest Camp', imageSlug: 'group celebrating new year around a campfire', description: 'A memorable New Year celebration amidst nature.'},
    ];

    const experiences = [
      { title: 'Sleep Under the Stars', icon: <Star className="w-10 h-10 text-accent-yellow" />, description: 'Experience the magic of night sky camping far from city lights.' },
      { title: 'Campfire & Chill', icon: <Grill className="w-10 h-10 text-accent-yellow" />, description: 'Cozy evenings with bonfires, music, stories, and delicious BBQ.' },
      { title: 'Adventure Teambuilding', icon: <Users className="w-10 h-10 text-accent-yellow" />, description: 'Boost team morale with exciting outdoor challenges and activities.' },
    ];
    
    const teamBuildingImages = [
      { alt: "Team solving a puzzle outdoors", slug: "corporate team working together on a puzzle" },
      { alt: "Group participating in a rope course", slug: "people on a high ropes adventure course" },
      { alt: "Colleagues kayaking together", slug: "team members kayaking on a lake" },
      { alt: "Outdoor presentation for a corporate group", slug: "business presentation in an outdoor setting" },
    ];

    const EventsPage = () => {
      const { toast } = useToast();
      const [formData, setFormData] = React.useState({ name: '', email: '', company: '', requirements: '' });

      const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
      };

      const handleSubmit = (e) => {
        e.preventDefault();
        // Basic validation
        if (!formData.name || !formData.email || !formData.company || !formData.requirements) {
          toast({
            title: "Uh oh! Something's missing.",
            description: "Please fill in all fields for your custom tour inquiry.",
            variant: "destructive",
          });
          return;
        }
        // Store in localStorage
        localStorage.setItem('corporateInquiry', JSON.stringify(formData));
        toast({
          title: "Inquiry Sent! 🎉",
          description: "We've received your request and will get back to you shortly.",
        });
        setFormData({ name: '', email: '', company: '', requirements: '' }); // Reset form
        console.log("Corporate Inquiry:", formData);
      };


      return (
        <div className="space-y-16 md:space-y-24 pb-16">
           <motion.section 
            className="bg-gradient-to-br from-primary to-secondary text-white py-20 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="container mx-auto px-4">
              <Tent size={64} className="mx-auto mb-4 text-accent-yellow" />
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-heading">Camping, Events & Corporate Tours</h1>
              <p className="text-lg md:text-xl max-w-3xl mx-auto">
                Discover curated camping experiences, unique social events, and adventurous corporate outings designed to inspire and connect.
              </p>
            </div>
          </motion.section>

          {/* Past Event Galleries */}
          <section className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Memorable Moments</h2>
            <p className="text-center text-muted-foreground mb-10 text-lg">A glimpse into our vibrant past events and gatherings.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pastEvents.map((event, index) => (
                <MotionCard 
                  key={event.id} 
                  className="group overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 border-2 border-transparent hover:border-primary"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="relative h-64">
                    <img  
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                     src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <CardTitle className="absolute bottom-4 left-4 text-xl text-white drop-shadow-md">{event.title}</CardTitle>
                  </div>
                  <CardContent className="p-6">
                    <CardDescription className="text-sm text-muted-foreground">{event.description}</CardDescription>
                     <Button variant="link" className="text-primary p-0 mt-2" asChild>
                        <Link to={`/events/${event.id}`}>View Gallery <Send size={14} className="ml-1" /></Link>
                     </Button>
                  </CardContent>
                </MotionCard>
              ))}
            </div>
          </section>

          {/* Create Experiences Section */}
          <section className="bg-gradient-to-bl from-sky-blue/5 via-forest-green/5 to-yellow-500/5 py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Craft Your Experience</h2>
              <p className="text-center text-muted-foreground mb-12 text-lg">We offer more than just trips; we create unforgettable experiences.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {experiences.map((exp, index) => (
                  <MotionCard 
                    key={exp.title} 
                    className="text-center p-8 bg-background/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="flex justify-center mb-6 p-4 bg-accent-yellow/20 rounded-full w-fit mx-auto">{exp.icon}</div>
                    <CardTitle className="text-2xl mb-3 text-secondary">{exp.title}</CardTitle>
                    <CardDescription className="text-base">{exp.description}</CardDescription>
                  </MotionCard>
                ))}
              </div>
            </div>
          </section>

          {/* Team Building Activities Photo Strip */}
          <section className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-heading text-primary">Elevate Your Team</h2>
            <p className="text-center text-muted-foreground mb-10 text-lg">Engaging and impactful team building activities in the lap of nature.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {teamBuildingImages.map((image, index) => (
                <motion.div 
                  key={index} 
                  className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg group"
                  initial={{ opacity: 0, filter: "blur(5px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                >
                  <img 
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                   src="https://images.unsplash.com/photo-1651932733903-cece45add6ff" />
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors flex items-end p-2">
                    <p className="text-white text-xs drop-shadow-sm">{image.alt}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Corporate Booking Form Section */}
          <section id="corporate" className="container mx-auto px-4 py-16 bg-gray-50 rounded-xl shadow-lg border">
            <div className="max-w-2xl mx-auto text-center">
              <Building size={48} className="mx-auto mb-4 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold mb-3 font-heading text-primary">Plan a Custom Tour for Your Team</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Let us design a unique and adventurous outing for your corporate team. Fill out the form below to get started.
              </p>
            </div>
            <motion.form 
              onSubmit={handleSubmit} 
              className="max-w-xl mx-auto space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div>
                <Label htmlFor="name" className="text-gray-700">Full Name</Label>
                <Input id="name" name="name" type="text" placeholder="Your Name" value={formData.name} onChange={handleInputChange} required className="mt-1"/>
              </div>
              <div>
                <Label htmlFor="email" className="text-gray-700">Email Address</Label>
                <Input id="email" name="email" type="email" placeholder="your.email@company.com" value={formData.email} onChange={handleInputChange} required className="mt-1"/>
              </div>
              <div>
                <Label htmlFor="company" className="text-gray-700">Company Name</Label>
                <Input id="company" name="company" type="text" placeholder="Your Company" value={formData.company} onChange={handleInputChange} required className="mt-1"/>
              </div>
              <div>
                <Label htmlFor="requirements" className="text-gray-700">Tour Requirements</Label>
                <Textarea id="requirements" name="requirements" placeholder="Tell us about your team size, preferred dates, activities, etc." value={formData.requirements} onChange={handleInputChange} required rows={4} className="mt-1"/>
              </div>
              <Button type="submit" size="lg" className="w-full bg-accent-yellow text-black hover:bg-accent-yellow/90">
                Request Custom Tour <Send size={18} className="ml-2" />
              </Button>
            </motion.form>
          </section>
        </div>
      );
    };

    export default EventsPage;
  