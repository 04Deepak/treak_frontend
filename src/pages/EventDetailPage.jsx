

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2, CalendarDays, MapPin, Tag, Star, Clock, Users, Utensils, Hotel, UserCheck, ShieldCheck, Plane } from 'lucide-react'; // Ensure all icons are imported
import { Card, CardContent, CardTitle } from '@/components/ui/card';


const EventDetailPage = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Define API URLs using the environment variable
  const BACKEND_BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;
  const API_EVENTS_URL = `${BACKEND_BASE_URL}/api/events`;

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        // This is the critical line for the fetch URL
        const eventApiUrl = `${API_EVENTS_URL}/${id}`; // Ensure ID is correctly interpolated
        const response = await fetch(eventApiUrl); // Make sure 'eventApiUrl' is a string

        if (!response.ok) {
          const errorDetail = await response.text();
          try {
            const errorJson = JSON.parse(errorDetail);
            throw new Error(`HTTP error! status: ${response.status} - ${errorJson.message || errorJson.error || errorDetail}`);
          } catch (e) {
            throw new Error(`HTTP error! status: ${response.status} - ${errorDetail}`);
          }
        }
        const data = await response.json();
        setEvent(data);
      } catch (err) {
        setError(err.message);
        console.error("Failed to fetch event details:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEventDetails();
  }, [id]); 

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-gray-50 p-6 rounded-lg">
        <Loader2 className="w-16 h-16 text-primary animate-spin" />
        <p className="mt-4 text-xl text-muted-foreground">Loading event details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-red-50 text-red-700 p-6 rounded-lg">
        <ShieldCheck className="w-16 h-16 mb-4" />
        <p className="text-xl font-semibold">Error Loading Event</p>
        <p className="mt-2 text-lg text-muted-foreground">{error}</p>
        <p className="mt-2 text-sm">Please try again later or check the event ID.</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-blue-50 text-blue-700 p-6 rounded-lg">
        <Tag className="w-16 h-16 mb-4" />
        <p className="text-xl font-semibold">Event Not Found</p>
        <p className="mt-2 text-lg text-muted-foreground">The event you are looking for does not exist or has been removed.</p>
        <Button asChild className="mt-4">
          <Link to="/events">Back to Events</Link>
        </Button>
      </div>
    );
  }

  const includesItems = [
    { icon: <Utensils className="w-8 h-8 text-primary" />, label: 'Food' },
    { icon: <Hotel className="w-8 h-8 text-primary" />, label: 'Accommodation' },
    { icon: <UserCheck className="w-8 h-8 text-primary" />, label: 'Instructor' },
    { icon: <ShieldCheck className="w-8 h-8 text-primary" />, label: 'First Aid' },
    { icon: <Plane className="w-8 h-8 text-primary" />, label: 'Travelling' },
  ];

  const placeholderImage = "https://images.unsplash.com/photo-1595872018818-97555653a011";

  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center md:text-left"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold font-heading text-primary mb-2">
          {event.name}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground">
          {event.category || 'A Majestic Adventure'} in {event.location}
        </p>
      </motion.header>

      {/* Hero Image Section */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative w-full h-96 rounded-lg overflow-hidden shadow-xl"
      >
        <img
          src={event.imageUrl || placeholderImage}
          alt={event.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-6 left-6 text-white">
          <h2 className="text-3xl font-bold">{event.name}</h2>
          <p className="text-lg">{event.location}</p>
        </div>
      </motion.section>

      {/* Quick Info Bar */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center" // Adjusted for 5 items
      >
        <Card className="p-4 flex flex-col items-center shadow-md">
          <CalendarDays className="w-8 h-8 text-primary mb-2" />
          <p className="text-sm text-muted-foreground">Date</p>
          <CardTitle className="text-lg text-secondary">{new Date(event.date).toLocaleDateString()}</CardTitle>
        </Card>
        <Card className="p-4 flex flex-col items-center shadow-md">
          <Clock className="w-8 h-8 text-primary mb-2" />
          <p className="text-sm text-muted-foreground">Duration</p>
          <CardTitle className="text-lg text-secondary">{event.duration}</CardTitle>
        </Card>
        <Card className="p-4 flex flex-col items-center shadow-md">
          <Star className="w-8 h-8 text-primary mb-2" />
          <p className="text-sm text-muted-foreground">Difficulty</p>
          <CardTitle className="text-lg text-secondary">{event.difficulty}</CardTitle>
        </Card>
        <Card className="p-4 flex flex-col items-center shadow-md">
          <Users className="w-8 h-8 text-primary mb-2" />
          <p className="text-sm text-muted-foreground">Age</p>
          <CardTitle className="text-lg text-secondary">Open</CardTitle> {/* Static as per image */}
        </Card>
        <Card className="p-4 flex flex-col items-center shadow-md">
          <MapPin className="w-8 h-8 text-primary mb-2" />
          <p className="text-sm text-muted-foreground">Group Size</p>
          <CardTitle className="text-lg text-secondary">15-20 approx.</CardTitle> {/* Static as per image */}
        </Card>
      </motion.section>

      {/* Includes Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="bg-gray-50 p-8 rounded-lg shadow-lg"
      >
        <h2 className="text-2xl font-bold font-heading text-primary mb-6">Includes</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-center">
          {includesItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center p-3 rounded-md bg-white shadow-sm border border-gray-100">
              {item.icon}
              <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* About/Description Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="space-y-6"
      >
        <h2 className="text-3xl font-bold font-heading text-primary">{event.name}</h2>
        <p className="text-muted-foreground leading-relaxed">
          {event.description || 'No detailed description available for this event.'}
        </p>

        {/* Placeholder for "Historical Insights" if event.description is very long or structured */}
        {event.description && event.description.length > 300 && (
          <div className="mt-8 space-y-4">
            <h3 className="text-2xl font-bold font-heading text-primary">Additional Insights</h3>
            <p className="text-muted-foreground leading-relaxed">
              Further details about this event, its significance, or specific features.
            </p>
            <a href="#" className="text-primary hover:underline text-lg font-semibold">Read More</a>
          </div>
        )}
      </motion.section>
    </div>
  );
};

export default EventDetailPage;