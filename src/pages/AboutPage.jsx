
    import React from 'react';
    import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
    import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
    import { Badge } from '@/components/ui/badge';
    import { Mountain, Users, ShieldCheck, Leaf, Zap, MapPin, Flag } from 'lucide-react';
    import { motion } from 'framer-motion';

    const MotionCard = motion(Card); // Define MotionCard

    const teamMembers = [
      { name: 'Rohan Kadam', role: 'Founder & Lead Guide', imageSlug: 'male trek guide smiling', bio: 'Passionate mountaineer with 10+ years of experience leading treks across the Sahyadris.' },
      { name: 'Priya Sharma', role: 'Operations Head', imageSlug: 'female operations manager in office', bio: 'Ensures smooth logistics and memorable experiences for all our adventurers.' },
      { name: 'Sameer Patil', role: 'Community Manager', imageSlug: 'male community manager interacting with people', bio: 'Connects our tribe and curates engaging events for fellow nature lovers.' },
      { name: 'Aisha Khan', role: 'Safety & Equipment Lead', imageSlug: 'female safety officer with gear', bio: 'Expert in outdoor safety protocols and maintaining top-quality gear.' },
    ];

    const whyChooseUsItems = [
      { icon: <Users className="w-10 h-10 text-primary" />, title: 'Experienced Guides', description: 'Our certified guides are local experts, passionate about sharing their knowledge and ensuring your safety.' },
      { icon: <ShieldCheck className="w-10 h-10 text-primary" />, title: 'Safety First', description: 'We adhere to the highest safety standards, with well-maintained equipment and emergency protocols.' },
      { icon: <Leaf className="w-10 h-10 text-primary" />, title: 'Eco-Friendly Focus', description: 'Committed to responsible tourism, minimizing our impact and promoting conservation.' },
      { icon: <Zap className="w-10 h-10 text-primary" />, title: 'Unique Experiences', description: 'We curate diverse adventures, from challenging treks to relaxing camps and cultural immersions.' },
    ];

    const timelineEvents = [
      { year: '2018', title: 'The Spark', description: 'A group of friends, fueled by their love for the Sahyadris, decides to share their passion.' },
      { year: '2019', title: 'First Official Trek', description: 'TreknBook Trekkers hosts its first organized trek to Rajgad Fort with 20 participants.' },
      { year: '2021', title: 'Expanding Horizons', description: 'Introduced camping, corporate tours, and increased our team of certified guides.' },
      { year: '2023', title: 'Community Growth', description: 'Reached 5000+ happy trekkers and launched several eco-initiatives.' },
      { year: 'Today', title: 'Adventure Continues', description: 'Constantly exploring new trails and creating unforgettable memories.' },
    ];


    const AboutPage = () => {
      return (
        <div className="space-y-16 md:space-y-24 pb-16">
          <motion.section 
            className="bg-gradient-to-br from-forest-green to-earthy-brown text-white py-20 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="container mx-auto px-4">
              <Mountain size={64} className="mx-auto mb-4 text-accent-yellow" />
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-heading">Our Story: Fuelled by Adventure</h1>
              <p className="text-lg md:text-xl max-w-3xl mx-auto">
                Learn about TreknBook Trekkers, our mission to connect people with nature, and the passionate team behind every journey.
              </p>
            </div>
          </motion.section>

          {/* Visual Story Timeline */}
          <section className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-heading text-primary">Our Journey So Far</h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-1 bg-gray-200 transform -translate-x-1/2"></div>
              
              {timelineEvents.map((event, index) => (
                <motion.div 
                  key={event.year}
                  className={`mb-12 md:flex ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center w-full`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="md:w-5/12">
                    <MotionCard className={`p-6 shadow-xl border-l-4 ${index % 2 === 0 ? 'border-sky-blue md:ml-auto' : 'border-accent-yellow md:mr-auto'}`}>
                      <Badge variant={index % 2 === 0 ? "default" : "secondary"} className="mb-2">{event.year}</Badge>
                      <h3 className="text-xl font-semibold font-heading text-secondary mb-1">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">{event.description}</p>
                    </MotionCard>
                  </div>
                  <div className="hidden md:flex md:w-2/12 justify-center">
                    <div className="w-8 h-8 bg-primary rounded-full border-4 border-white shadow-md flex items-center justify-center">
                       <Flag size={16} className="text-white" />
                    </div>
                  </div>
                  <div className="md:w-5/12"></div> {/* Spacer */}
                </motion.div>
              ))}
            </div>
          </section>

          {/* Photos of Core Team */}
          <section id="team" className="bg-gray-50 py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-heading text-primary">Meet Our Core Team</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {teamMembers.map((member, index) => (
                  <MotionCard 
                    key={member.name} 
                    className="text-center p-6 shadow-lg hover:shadow-xl transition-shadow"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Avatar className="w-28 h-28 mx-auto mb-4 border-4 border-primary shadow-md">
                      <AvatarImage src={`/placeholder-avatar.jpg`} asChild >
                         <img  alt={`${member.name} - ${member.role}`} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                      </AvatarImage>
                      <AvatarFallback>{member.name.substring(0,2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-xl text-secondary mb-1">{member.name}</CardTitle>
                    <p className="text-sm text-accent font-semibold mb-2">{member.role}</p>
                    <CardDescription className="text-xs">{member.bio}</CardDescription>
                  </MotionCard>
                ))}
              </div>
            </div>
          </section>
          
          {/* Why Choose Us? */}
          <section className="container mx-auto px-4">
             <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-heading text-primary">Why Choose TreknBook Trekkers?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {whyChooseUsItems.map((item, index) => (
                <MotionCard 
                  key={item.title} 
                  className="p-6 text-center bg-gradient-to-br from-green-50 to-blue-50 shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex justify-center mb-4">{item.icon}</div>
                  <CardTitle className="text-lg font-semibold text-secondary mb-2">{item.title}</CardTitle>
                  <CardDescription className="text-sm">{item.description}</CardDescription>
                </MotionCard>
              ))}
            </div>
            <div className="text-center mt-10 flex justify-center space-x-4">
                <Badge variant="outline" className="text-lg p-3 border-primary text-primary">Certified Guides</Badge>
                <Badge variant="outline" className="text-lg p-3 border-primary text-primary">Safe Travel</Badge>
                <Badge variant="outline" className="text-lg p-3 border-primary text-primary">Eco-Friendly</Badge>
            </div>
          </section>

          {/* Our Mission Section */}
          <section className="bg-secondary text-secondary-foreground py-16">
            <div className="container mx-auto px-4 text-center">
              <MapPin size={48} className="mx-auto mb-4 text-accent-yellow" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading text-white">Our Mission</h2>
              <p className="text-lg md:text-xl max-w-3xl mx-auto text-secondary-foreground/80">
                To inspire a love for the outdoors by providing safe, enjoyable, and memorable trekking and adventure experiences. We aim to foster a community that respects nature and embraces the thrill of exploration.
              </p>
            </div>
          </section>
        </div>
      );
    };

    export default AboutPage;
  