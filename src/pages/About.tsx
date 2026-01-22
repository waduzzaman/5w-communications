import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Target, Eye, Heart, Globe, Award, Users, ArrowRight, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import aboutOffice from "@/assets/about-office.jpg";

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We pursue the highest standards in everything we do, from strategy to execution.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "Ethical practice and transparency are the foundations of our client relationships.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work as true partners with our clients, integrating seamlessly with their teams.",
  },
  {
    icon: Globe,
    title: "Innovation",
    description: "We embrace new ideas and technologies to stay ahead in a rapidly evolving landscape.",
  },
];

const team = [
  {
    name: "Fatima Ahmed",
    role: "Founder & CEO",
    bio: "20+ years in global communications, former head of PR at a Fortune 500 company.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    name: "David Thompson",
    role: "Managing Director, Toronto",
    bio: "Former journalist with deep media relationships across North America.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    name: "Rashid Khan",
    role: "Head of Strategy",
    bio: "Strategic communications expert specializing in crisis management and corporate affairs.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    name: "Jennifer Liu",
    role: "Director of Digital",
    bio: "Digital marketing veteran with expertise in social media and content strategy.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
];

const milestones = [
  { year: "2009", event: "Founded in Dhaka with a vision for excellence in communications" },
  { year: "2012", event: "Won first major international client account" },
  { year: "2016", event: "Expanded to Toronto, establishing North American presence" },
  { year: "2019", event: "Recognized as 'Agency of the Year' by PR Week Asia" },
  { year: "2022", event: "Launched digital transformation practice" },
  { year: "2024", event: "Celebrated 15 years of communications excellence" },
];

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-cobalt-deep relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-mulberry rounded-full blur-3xl" />
        </div>
        
        <div className="container-custom section-padding !pt-0 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-2 bg-mulberry/20 text-mulberry text-sm font-medium rounded-full mb-6">
              About 5W Communications
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Your Story Is Our Mission
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              For over 15 years, we've helped brands across the globe share their stories, 
              build their reputations, and connect with the audiences that matter most.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-mulberry font-medium tracking-wider uppercase text-sm">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
                Building Bridges Through Communication
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  5W Communications was founded in 2009 in Dhaka, Bangladesh, with a simple yet 
                  powerful vision: to help organizations tell their stories in ways that resonate, 
                  inspire, and drive action.
                </p>
                <p>
                  Our name embodies the journalistic fundamentals – Who, What, When, Where, and Why – 
                  that form the backbone of every effective communication strategy. We believe that 
                  understanding these elements deeply is what separates good PR from great PR.
                </p>
                <p>
                  Today, with offices in Dhaka and Toronto, we serve clients across industries and 
                  continents, bringing together local market expertise with global best practices to 
                  deliver communications that create real impact.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={aboutOffice}
                alt="5W Communications Team"
                className="rounded-lg shadow-xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card p-10 rounded-lg shadow-md"
            >
              <div className="w-14 h-14 bg-gold/10 rounded-lg flex items-center justify-center mb-6">
                <Target className="text-gold" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the trusted strategic partner that helps organizations articulate their 
                vision, build meaningful connections with stakeholders, and achieve their 
                communication objectives through innovative and ethical practices.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card p-10 rounded-lg shadow-md"
            >
              <div className="w-14 h-14 bg-gold/10 rounded-lg flex items-center justify-center mb-6">
                <Eye className="text-gold" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be recognized as a leading global communications agency that sets the 
                standard for strategic excellence, creative innovation, and measurable 
                results in public relations and corporate communications.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-mulberry font-medium tracking-wider uppercase text-sm">What Drives Us</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
              Our Core Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-cobalt-deep rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-mulberry" size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="section-padding bg-navy-deep">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-mulberry font-medium tracking-wider uppercase text-sm">Global Presence</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mt-3 mb-6">
              Two Continents, One Vision
            </h2>
            <p className="text-primary-foreground/80 text-lg">
              Our strategic locations in South Asia and North America enable us to serve 
              clients across time zones with local expertise and global perspective.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 p-8 rounded-lg"
            >
              <Globe className="text-mulberry mb-4" size={32} />
              <h3 className="text-2xl font-bold text-primary-foreground mb-2">Dhaka, Bangladesh</h3>
              <p className="text-primary-foreground/60 text-sm uppercase tracking-wider mb-4">Headquarters</p>
              <p className="text-primary-foreground/80">
                Our headquarters serves as the hub for South Asian markets, bringing deep 
                understanding of regional media landscapes and cultural nuances.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 p-8 rounded-lg"
            >
              <Globe className="text-mulberry mb-4" size={32} />
              <h3 className="text-2xl font-bold text-primary-foreground mb-2">Toronto, Canada</h3>
              <p className="text-primary-foreground/60 text-sm uppercase tracking-wider mb-4">North American Office</p>
              <p className="text-primary-foreground/80">
                Our Toronto office extends our reach across North America, connecting clients 
                with major media markets and international stakeholders.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-gold font-medium tracking-wider uppercase text-sm">Our Journey</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
              Key Milestones
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-mulberry rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {milestone.year}
                  </div>
                  {index !== milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-foreground font-medium">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="section-padding bg-secondary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-mulberry font-medium tracking-wider uppercase text-sm">Leadership</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground text-lg">
              Experienced professionals dedicated to your success.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-lg overflow-hidden shadow-md group"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-foreground">{member.name}</h3>
                  <p className="text-mulberry text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                  <div className="flex gap-3 mt-4">
                    <a href="#" className="text-muted-foreground hover:text-mulberry transition-colors">
                      <Linkedin size={18} />
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-mulberry transition-colors">
                      <Twitter size={18} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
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
            className="bg-cobalt-deep rounded-2xl p-10 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-mulberry rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-mulberry rounded-full blur-3xl" />
            </div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
                Let's Write Your Story Together
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
                Ready to elevate your communications strategy? We'd love to hear from you.
              </p>
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Get in Touch
                  <ArrowRight size={20} />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}