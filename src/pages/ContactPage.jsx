// // import React from 'react';
// //     import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// //     import { Button } from '@/components/ui/button';
// //     import { Input } from '@/components/ui/input';
// //     import { Textarea } from '@/components/ui/textarea';
// //     import { Label } from '@/components/ui/label';
// //     import { Phone, Mail, MapPin, Send, MessageSquare, Clock, AlertTriangle } from 'lucide-react';
// //     import { motion } from 'framer-motion';
// //     import { useToast } from '@/components/ui/use-toast';

// //     const ContactPage = () => {
// //       const { toast } = useToast();
// //       const [formData, setFormData] = React.useState({ name: '', email: '', subject: '', message: '' });

// //       const handleInputChange = (e) => {
// //         const { name, value } = e.target;
// //         setFormData(prev => ({ ...prev, [name]: value }));
// //       };

// //       const handleSubmit = (e) => {
// //         e.preventDefault();
// //          if (!formData.name || !formData.email || !formData.subject || !formData.message) {
// //           toast({
// //             title: "Oops! Fields Missing",
// //             description: "Please fill all fields in the inquiry form.",
// //             variant: "destructive",
// //           });
// //           return;
// //         }
// //         localStorage.setItem('contactInquiry', JSON.stringify(formData));
// //         toast({
// //           title: "Message Sent! 🚀",
// //           description: "Thanks for reaching out! We'll get back to you soon.",
// //         });
// //         setFormData({ name: '', email: '', subject: '', message: '' });
// //         console.log("Contact Form Data:", formData);
// //       };

// //       return (
// //         <div className="space-y-16 md:space-y-24 pb-16">
// //           <motion.section 
// //             className="bg-gradient-to-br from-accent-yellow via-orange-400 to-red-500 text-white py-20 text-center"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             transition={{ duration: 0.7 }}
// //           >
// //             <div className="container mx-auto px-4">
// //               <Mail size={64} className="mx-auto mb-4" />
// //               <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-heading">Get in Touch</h1>
// //               <p className="text-lg md:text-xl max-w-3xl mx-auto">
// //                 Have questions, suggestions, or just want to say hello? We'd love to hear from you!
// //               </p>
// //             </div>
// //           </motion.section>

// //           <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-start">
// //             {/* Inquiry Form Section */}
// //             <motion.section 
// //               id="inquiry-form"
// //               initial={{ opacity: 0, x: -20 }}
// //               animate={{ opacity: 1, x: 0 }}
// //               transition={{ duration: 0.5, delay: 0.2 }}
// //             >
// //               <Card className="shadow-xl border-2 border-primary/20">
// //                 <CardHeader>
// //                   <CardTitle className="text-2xl font-heading text-primary flex items-center">
// //                     <Send size={28} className="mr-3 text-accent-yellow"/> Send Us a Message
// //                   </CardTitle>
// //                   <CardDescription>Fill out the form below and we'll get back to you as soon as possible.</CardDescription>
// //                 </CardHeader>
// //                 <CardContent>
// //                   <form onSubmit={handleSubmit} className="space-y-6">
// //                     <div>
// //                       <Label htmlFor="name">Full Name</Label>
// //                       <Input id="name" name="name" type="text" placeholder="John Doe" value={formData.name} onChange={handleInputChange} required className="mt-1"/>
// //                     </div>
// //                     <div>
// //                       <Label htmlFor="email">Email Address</Label>
// //                       <Input id="email" name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={handleInputChange} required className="mt-1"/>
// //                     </div>
// //                     <div>
// //                       <Label htmlFor="subject">Subject</Label>
// //                       <Input id="subject" name="subject" type="text" placeholder="Inquiry about Rajgad Trek" value={formData.subject} onChange={handleInputChange} required className="mt-1"/>
// //                     </div>
// //                     <div>
// //                       <Label htmlFor="message">Message</Label>
// //                       <Textarea id="message" name="message" placeholder="Your message here..." value={formData.message} onChange={handleInputChange} required rows={5} className="mt-1"/>
// //                     </div>
// //                     <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
// //                       Send Message <Send size={18} className="ml-2"/>
// //                     </Button>
// //                   </form>
// //                 </CardContent>
// //               </Card>
// //             </motion.section>

// //             {/* Contact Info & Map Section */}
// //             <motion.section
// //               initial={{ opacity: 0, x: 20 }}
// //               animate={{ opacity: 1, x: 0 }}
// //               transition={{ duration: 0.5, delay: 0.4 }}
// //               className="space-y-8"
// //             >
// //               <Card className="shadow-lg border-secondary/20">
// //                 <CardHeader>
// //                   <CardTitle className="text-xl font-heading text-secondary flex items-center">
// //                     <Phone size={24} className="mr-3 text-sky-blue"/>Direct Contact
// //                   </CardTitle>
// //                 </CardHeader>
// //                 <CardContent className="space-y-3 text-muted-foreground">
// //                   <p className="flex items-center"><Mail size={18} className="mr-2 text-forest-green"/> Email: <a href="mailto:info@TreknBooktrekkers.com" className="ml-1 text-primary hover:underline">info@TreknBooktrekkers.com</a></p>
// //                   <p className="flex items-center"><Phone size={18} className="mr-2 text-forest-green"/> Phone: <a href="tel:+910000000000" className="ml-1 text-primary hover:underline">+91 (000) 000-0000</a></p>
// //                   <p className="flex items-center"><MessageSquare size={18} className="mr-2 text-forest-green"/> WhatsApp: <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="ml-1 text-primary hover:underline">+91 (000) 000-0000</a> (Click to Chat)</p>
// //                   <p className="flex items-center"><Clock size={18} className="mr-2 text-forest-green"/> Office Hours: Mon - Sat, 10 AM - 6 PM</p>
// //                 </CardContent>
// //               </Card>

// //               <Card className="shadow-lg border-secondary/20">
// //                  <CardHeader>
// //                     <CardTitle className="text-xl font-heading text-secondary flex items-center">
// //                         <AlertTriangle size={24} className="mr-3 text-red-500"/>Emergency Contact
// //                     </CardTitle>
// //                  </CardHeader>
// //                  <CardContent>
// //                     <p className="text-muted-foreground">For urgent matters during a trek:</p>
// //                     <p className="font-semibold text-red-600 text-lg">+91 (999) 999-9999 (24/7 Trek Support)</p>
// //                  </CardContent>
// //               </Card>
              
// //               <div>
// //                 <h3 className="text-2xl font-bold mb-4 font-heading text-primary flex items-center"><MapPin size={26} className="mr-3 text-earthy-brown"/> Our Base Locations</h3>
// //                 <p className="text-muted-foreground mb-4">We operate primarily from Pune and Mumbai. Specific trek start points vary.</p>
// //                 <div className="aspect-video bg-gray-200 rounded-lg shadow-md flex items-center justify-center">
// //                   <MapPin size={48} className="text-gray-400" />
// //                   <p className="ml-3 text-gray-500">Embedded Map Placeholder (OpenStreetMap)</p>
// //                 </div>
// //               </div>
// //             </motion.section>
// //           </div>

// //           {/* WhatsApp Widget Placeholder - conceptual */}
// //           <div className="fixed bottom-5 right-5 z-40">
// //             <Button
// //                 variant="default"
// //                 size="icon"
// //                 className="rounded-full h-14 w-14 bg-green-500 hover:bg-green-600 shadow-lg"
// //                 onClick={() => window.open('https://wa.me/9356217238', '_blank')}
// //                 aria-label="Chat on WhatsApp"
// //             >
// //                 <MessageSquare className="h-7 w-7 text-white" />
// //             </Button>
// //           </div>
// //         </div>
// //       );
// //     };

// //     export default ContactPage;






// import React from 'react';
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Textarea } from '@/components/ui/textarea';
// import { Label } from '@/components/ui/label';
// import { Phone, Mail, MapPin, Send, MessageSquare, Clock, AlertTriangle } from 'lucide-react';
// import { motion } from 'framer-motion';
// import { useToast } from '@/components/ui/use-toast';

// // Single place to change the phone number
// const MY_NUMBER = "9356217238";

// const ContactPage = () => {
//   const { toast } = useToast();
//   const [formData, setFormData] = React.useState({ name: '', email: '', subject: '', message: '' });

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!formData.name || !formData.email || !formData.subject || !formData.message) {
//       toast({
//         title: "Oops! Fields Missing",
//         description: "Please fill all fields in the inquiry form.",
//         variant: "destructive",
//       });
//       return;
//     }
//     localStorage.setItem('contactInquiry', JSON.stringify(formData));
//     toast({
//       title: "Message Sent! 🚀",
//       description: "Thanks for reaching out! We'll get back to you soon.",
//     });
//     setFormData({ name: '', email: '', subject: '', message: '' });
//     console.log("Contact Form Data:", formData);
//   };

//   return (
//     <div className="space-y-16 md:space-y-24 pb-16">
//       <motion.section 
//         className="bg-gradient-to-br from-accent-yellow via-orange-400 to-red-500 text-white py-20 text-center"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.7 }}
//       >
//         <div className="container mx-auto px-4">
//           <Mail size={64} className="mx-auto mb-4" />
//           <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-heading">Get in Touch</h1>
//           <p className="text-lg md:text-xl max-w-3xl mx-auto">
//             Have questions, suggestions, or just want to say hello? We'd love to hear from you!
//           </p>
//         </div>
//       </motion.section>

//       <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-start">
//         {/* Inquiry Form Section */}
//         <motion.section 
//           id="inquiry-form"
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.5, delay: 0.2 }}
//         >
//           <Card className="shadow-xl border-2 border-primary/20">
//             <CardHeader>
//               <CardTitle className="text-2xl font-heading text-primary flex items-center">
//                 <Send size={28} className="mr-3 text-accent-yellow"/> Send Us a Message
//               </CardTitle>
//               <CardDescription>Fill out the form below and we'll get back to you as soon as possible.</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div>
//                   <Label htmlFor="name">Full Name</Label>
//                   <Input id="name" name="name" type="text" placeholder="John Doe" value={formData.name} onChange={handleInputChange} required className="mt-1"/>
//                 </div>
//                 <div>
//                   <Label htmlFor="email">Email Address</Label>
//                   <Input id="email" name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={handleInputChange} required className="mt-1"/>
//                 </div>
//                 <div>
//                   <Label htmlFor="subject">Subject</Label>
//                   <Input id="subject" name="subject" type="text" placeholder="Inquiry about Rajgad Trek" value={formData.subject} onChange={handleInputChange} required className="mt-1"/>
//                 </div>
//                 <div>
//                   <Label htmlFor="message">Message</Label>
//                   <Textarea id="message" name="message" placeholder="Your message here..." value={formData.message} onChange={handleInputChange} required rows={5} className="mt-1"/>
//                 </div>
//                 <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
//                   Send Message <Send size={18} className="ml-2"/>
//                 </Button>
//               </form>
//             </CardContent>
//           </Card>
//         </motion.section>

//         {/* Contact Info & Map Section */}
//         <motion.section
//           initial={{ opacity: 0, x: 20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.5, delay: 0.4 }}
//           className="space-y-8"
//         >
//           <Card className="shadow-lg border-secondary/20">
//             <CardHeader>
//               <CardTitle className="text-xl font-heading text-secondary flex items-center">
//                 <Phone size={24} className="mr-3 text-sky-blue"/>Direct Contact
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-3 text-muted-foreground">
//               <p className="flex items-center">
//                 <Mail size={18} className="mr-2 text-forest-green"/> Email: 
//                 <a href="mailto:info@TreknBooktrekkers.com" className="ml-1 text-primary hover:underline">info@TreknBooktrekkers.com</a>
//               </p>

//               <p className="flex items-center">
//                 <Phone size={18} className="mr-2 text-forest-green"/> Phone: 
//                 <a href={`tel:+91${MY_NUMBER}`} className="ml-1 text-primary hover:underline">+91 {MY_NUMBER}</a>
//               </p>

//               <p className="flex items-center">
//                 <MessageSquare size={18} className="mr-2 text-forest-green"/> WhatsApp: 
//                 <a href={`https://wa.me/91${MY_NUMBER}`} target="_blank" rel="noopener noreferrer" className="ml-1 text-primary hover:underline">+91 {MY_NUMBER}</a> (Click to Chat)
//               </p>

//               <p className="flex items-center"><Clock size={18} className="mr-2 text-forest-green"/> Office Hours: Mon - Sat, 10 AM - 6 PM</p>
//             </CardContent>
//           </Card>

//           <Card className="shadow-lg border-secondary/20">
//              <CardHeader>
//                 <CardTitle className="text-xl font-heading text-secondary flex items-center">
//                     <AlertTriangle size={24} className="mr-3 text-red-500"/>Emergency Contact
//                 </CardTitle>
//              </CardHeader>
//              <CardContent>
//                 <p className="text-muted-foreground">For urgent matters during a trek:</p>
//                 <p className="font-semibold text-red-600 text-lg">+91 {MY_NUMBER} (24/7 Trek Support)</p>
//              </CardContent>
//           </Card>
          
//           <div>
//             <h3 className="text-2xl font-bold mb-4 font-heading text-primary flex items-center"><MapPin size={26} className="mr-3 text-earthy-brown"/> Our Base Locations</h3>
//             <p className="text-muted-foreground mb-4">We operate primarily from Pune and Mumbai. Specific trek start points vary.</p>
//             <div className="aspect-video bg-gray-200 rounded-lg shadow-md flex items-center justify-center">
//               <MapPin size={48} className="text-gray-400" />
//               <p className="ml-3 text-gray-500">Embedded Map Placeholder (OpenStreetMap)</p>
//             </div>
//           </div>
//         </motion.section>
//       </div>

//       {/* WhatsApp Widget Placeholder - conceptual */}
//       <div className="fixed bottom-5 right-5 z-40">
//         <Button
//             variant="default"
//             size="icon"
//             className="rounded-full h-14 w-14 bg-green-500 hover:bg-green-600 shadow-lg"
//             onClick={() => window.open(`https://wa.me/91${MY_NUMBER}`, '_blank')}
//             aria-label="Chat on WhatsApp"
//         >
//             <MessageSquare className="h-7 w-7 text-white" />
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default ContactPage;




import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin, Send, MessageSquare, Clock, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';

// YOUR NUMBER HERE (change anytime)
const MY_NUMBER = "9356217238";

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = React.useState({ name: '', email: '', subject: '', message: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // SEND DATA TO WHATSAPP
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast({
        title: "Oops! Fields Missing",
        description: "Please fill all fields in the inquiry form.",
        variant: "destructive",
      });
      return;
    }

    // WhatsApp Formatted Message
    const message =
      `New Inquiry Received:%0A` +
      `-------------------------%0A` +
      `Name: ${formData.name}%0A` +
      `Email: ${formData.email}%0A` +
      `Subject: ${formData.subject}%0A` +
      `Message: ${formData.message}%0A` +
      `-------------------------%0A`;

    // Open WhatsApp chat
    window.open(`https://wa.me/91${MY_NUMBER}?text=${message}`, "_blank");

    toast({
      title: "Message Sent! 🚀",
      description: "Your inquiry has been delivered to our WhatsApp.",
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="space-y-16 md:space-y-24 pb-16">

      {/* HEADER */}
      <motion.section 
        className="bg-gradient-to-br from-accent-yellow via-orange-400 to-red-500 text-white py-20 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <div className="container mx-auto px-4">
          <Mail size={64} className="mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-heading">Get in Touch</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto">
            Have questions, suggestions, or just want to say hello? We'd love to hear from you!
          </p>
        </div>
      </motion.section>

      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-start">

        {/* FORM */}
        <motion.section 
          id="inquiry-form"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="shadow-xl border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-heading text-primary flex items-center">
                <Send size={28} className="mr-3 text-accent-yellow"/> Send Us a Message
              </CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you shortly.</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">

                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" type="text" 
                    placeholder="John Doe" 
                    value={formData.name} onChange={handleInputChange} required />
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" name="email" type="email" 
                    placeholder="you@example.com" 
                    value={formData.email} onChange={handleInputChange} required />
                </div>

                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" type="text" 
                    placeholder="Inquiry about Rajgad Trek" 
                    value={formData.subject} onChange={handleInputChange} required />
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" rows={5}
                    placeholder="Your message here..." 
                    value={formData.message} onChange={handleInputChange} required />
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                  Send Message <Send size={18} className="ml-2"/>
                </Button>

              </form>
            </CardContent>
          </Card>
        </motion.section>

        {/* CONTACT DETAILS */}
        <motion.section
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-8"
        >

          {/* DIRECT CONTACT CARD */}
          <Card className="shadow-lg border-secondary/20">
            <CardHeader>
              <CardTitle className="text-xl font-heading text-secondary flex items-center">
                <Phone size={24} className="mr-3 text-sky-blue"/>Direct Contact
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3 text-muted-foreground">
              <p className="flex items-center">
                <Mail size={18} className="mr-2 text-forest-green"/> Email: 
                <a href="mailto:info@TreknBooktrekkers.com" className="ml-1 text-primary hover:underline">
                  info@TreknBooktrekkers.com
                </a>
              </p>

              <p className="flex items-center">
                <Phone size={18} className="mr-2 text-forest-green"/> Phone: 
                <a href={`tel:+91${MY_NUMBER}`} className="ml-1 text-primary hover:underline">
                  +91 {MY_NUMBER}
                </a>
              </p>

              <p className="flex items-center">
                <MessageSquare size={18} className="mr-2 text-forest-green"/> WhatsApp: 
                <a href={`https://wa.me/91${MY_NUMBER}`} 
                  target="_blank" rel="noopener noreferrer" 
                  className="ml-1 text-primary hover:underline">
                  +91 {MY_NUMBER}
                </a> 
                (Click to Chat)
              </p>

              <p className="flex items-center">
                <Clock size={18} className="mr-2 text-forest-green"/> Office Hours: Mon - Sat, 10 AM - 6 PM
              </p>
            </CardContent>
          </Card>

          {/* EMERGENCY */}
          <Card className="shadow-lg border-secondary/20">
            <CardHeader>
              <CardTitle className="text-xl font-heading text-secondary flex items-center">
                <AlertTriangle size={24} className="mr-3 text-red-500"/>Emergency Contact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">For urgent trek issues:</p>
              <p className="font-semibold text-red-600 text-lg">+91 {MY_NUMBER} (24/7 Support)</p>
            </CardContent>
          </Card>

        </motion.section>
      </div>

      {/* WHATSAPP FLOATING BUTTON */}
      <div className="fixed bottom-5 right-5 z-40">
        <Button
          variant="default"
          size="icon"
          className="rounded-full h-14 w-14 bg-green-500 hover:bg-green-600 shadow-lg"
          onClick={() => window.open(`https://wa.me/91${MY_NUMBER}`, '_blank')}
        >
          <MessageSquare className="h-7 w-7 text-white" />
        </Button>
      </div>
    </div>
  );
};

export default ContactPage;
