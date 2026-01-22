import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Clock, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Layout } from "@/components/layout/Layout";
import { useToast } from "@/hooks/use-toast";

const offices = [
  {
    city: "Dhaka, Bangladesh",
    type: "Headquarters",
    address: "House 42, Road 11, Banani\nDhaka 1213, Bangladesh",
    phone: "+880 1700 000 000",
    email: "dhaka@5wcommunications.com",
    hours: "Sun-Thu: 9:00 AM - 6:00 PM",
  },
  {
    city: "Toronto, Canada",
    type: "North American Office",
    address: "100 King Street West, Suite 5600\nToronto, ON M5X 1C9",
    phone: "+1 (416) 000 0000",
    email: "toronto@5wcommunications.com",
    hours: "Mon-Fri: 9:00 AM - 5:00 PM",
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you within 24 hours.",
    });

    setFormData({ name: "", email: "", company: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-cobalt-deep">
        <div className="container-custom section-padding !pt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-2 bg-mulberry/20 text-mulberry text-sm font-medium rounded-full mb-6">
              Get in Touch
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Whether you're looking for strategic communications support or just want to learn more 
              about our services, we'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-foreground mb-6">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and a member of our team will get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                    Company / Organization
                  </label>
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company Name"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    How Can We Help? *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your communications needs..."
                    rows={6}
                  />
                </div>

                <Button type="submit" variant="mulberry" size="lg" disabled={isSubmitting} className="w-full md:w-auto">
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Office Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Offices</h2>
              <p className="text-muted-foreground mb-8">
                Visit us at one of our global locations or reach out directly.
              </p>

              <div className="space-y-8">
                {offices.map((office) => (
                  <div key={office.city} className="bg-card p-6 rounded-lg shadow-md">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-mulberry/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="text-mulberry" size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground text-lg">{office.city}</h3>
                        <p className="text-mulberry text-sm">{office.type}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3 text-muted-foreground">
                      <p className="whitespace-pre-line">{office.address}</p>
                      <p className="flex items-center gap-2">
                        <Phone size={16} className="text-mulberry" />
                        <a href={`tel:${office.phone}`} className="hover:text-mulberry transition-colors">
                          {office.phone}
                        </a>
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail size={16} className="text-mulberry" />
                        <a href={`mailto:${office.email}`} className="hover:text-mulberry transition-colors">
                          {office.email}
                        </a>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock size={16} className="text-mulberry" />
                        {office.hours}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* General Contact */}
              <div className="mt-8 p-6 bg-cobalt-deep rounded-lg">
                <h3 className="font-bold text-primary-foreground mb-4">General Inquiries</h3>
                <div className="space-y-3">
                  <a
                    href="mailto:hello@5wcommunications.com"
                    className="flex items-center gap-3 text-primary-foreground/80 hover:text-mulberry transition-colors"
                  >
                    <Mail size={18} className="text-mulberry" />
                    hello@5wcommunications.com
                  </a>
                  <a
                    href="tel:+8801700000000"
                    className="flex items-center gap-3 text-primary-foreground/80 hover:text-mulberry transition-colors"
                  >
                    <Phone size={18} className="text-mulberry" />
                    +880 1700 000 000
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 bg-secondary relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={48} className="text-mulberry mx-auto mb-4" />
            <p className="text-muted-foreground">
              Interactive map would be displayed here
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Dhaka HQ & Toronto Office
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-secondary rounded-2xl p-10 md:p-16"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Why Work With 5W Communications?
                </h2>
                <ul className="space-y-3">
                  {[
                    "15+ years of PR excellence",
                    "Global reach with local expertise",
                    "Award-winning campaigns",
                    "Dedicated senior-level attention",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle2 className="text-mulberry flex-shrink-0" size={20} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-center md:text-right">
                <p className="text-muted-foreground mb-6">
                  Ready to elevate your communications strategy?
                </p>
                <Button variant="mulberry" size="xl">
                  Schedule a Consultation
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}