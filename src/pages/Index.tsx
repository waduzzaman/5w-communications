import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, Globe, Users, Target, Shield, TrendingUp, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import heroBg from "@/assets/hero-bg.jpg";
import aboutOffice from "@/assets/about-office.jpg";

const services = [
  {
    icon: Target,
    title: "PR Strategy & Media Relations",
    description: "Craft compelling narratives and build meaningful media relationships that amplify your brand's voice.",
  },
  {
    icon: Shield,
    title: "Crisis Communications",
    description: "Protect and preserve your reputation with strategic crisis management and rapid response protocols.",
  },
  {
    icon: Globe,
    title: "Digital PR & Social Media",
    description: "Engage audiences across digital platforms with integrated campaigns that drive measurable results.",
  },
  {
    icon: TrendingUp,
    title: "Brand & Reputation Management",
    description: "Build and maintain a powerful brand presence that resonates with your target audiences.",
  },
];

const industries = [
  "Technology",
  "Healthcare",
  "Financial Services",
  "Consumer Brands",
  "Real Estate",
  "Energy & Sustainability",
  "Hospitality",
  "Non-Profit",
];

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "200+", label: "Clients Served" },
  { value: "50+", label: "Industry Awards" },
  { value: "2", label: "Global Offices" },
];

const testimonials = [
  {
    quote: "5W Communications transformed our brand narrative and helped us secure coverage in top-tier publications we never thought possible.",
    author: "Sarah Chen",
    role: "CEO, TechForward",
  },
  {
    quote: "Their crisis management expertise saved our company's reputation during one of the most challenging periods in our history.",
    author: "Michael Rahman",
    role: "COO, Global Industries Ltd.",
  },
  {
    quote: "A truly strategic partner that understands both local nuances and global best practices in communications.",
    author: "Priya Sharma",
    role: "Marketing Director, Innovate Corp",
  },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-cobalt-deep/60" />
        </div>
        
        <div className="container-custom section-padding relative z-10 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="inline-block px-4 py-2 bg-mulberry/20 text-mulberry text-sm font-medium rounded-full mb-6">
              Strategic Communications Agency
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              Shape Narratives.
              <br />
              <span className="text-gradient-mulberry">Build Legacies.</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl leading-relaxed">
              From Dhaka to Toronto, we help visionary brands craft their stories, 
              manage their reputations, and connect with audiences that matter.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Start Your Story
                  <ArrowRight size={20} />
                </Link>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <Link to="/services">Our Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-mulberry rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Snapshot */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gold font-medium tracking-wider uppercase text-sm">Who We Are</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
                Communications That Create Impact
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                5W Communications is a global public relations and strategic communications 
                agency headquartered in Dhaka, Bangladesh, with a presence in Toronto, Canada. 
                We combine local expertise with international best practices to help brands 
                navigate the complex media landscape.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Our name represents the five pillars of effective storytelling: Who, What, 
                When, Where, and Why – the foundation of every compelling narrative we craft.
              </p>
              <Button variant="cobalt" size="lg" asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight size={18} />
                </Link>
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src={aboutOffice}
                alt="5W Communications Office"
                className="rounded-lg shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-mulberry p-6 rounded-lg shadow-lg">
                <p className="text-3xl font-bold text-white">15+</p>
                <p className="text-white/80 font-medium">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-mulberry font-medium tracking-wider uppercase text-sm">Our Expertise</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              Core Services
            </h2>
            <p className="text-muted-foreground text-lg">
              We offer a comprehensive suite of communications services designed to 
              elevate your brand and connect you with the audiences that matter most.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-mulberry/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-mulberry/20 transition-colors">
                  <service.icon className="text-mulberry" size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="mulberry" size="lg" asChild>
              <Link to="/services">
                View All Services
                <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-cobalt-deep">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-bold text-mulberry mb-2">{stat.value}</p>
                <p className="text-primary-foreground/70 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-medium tracking-wider uppercase text-sm">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-8">
                The 5W Difference
              </h2>
              
              <div className="space-y-6">
                {[
                  { title: "Global Reach, Local Expertise", desc: "Offices in Dhaka and Toronto give us unique insights into both South Asian and North American markets." },
                  { title: "Results-Driven Approach", desc: "We measure success by tangible outcomes – increased coverage, improved sentiment, and business growth." },
                  { title: "Integrated Strategies", desc: "Our holistic approach combines traditional PR with digital innovation for maximum impact." },
                  { title: "Senior-Level Attention", desc: "Your account is managed by experienced professionals, not handed off to juniors." },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <CheckCircle2 className="text-gold flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Award, title: "Award-Winning", desc: "Recognized excellence in PR" },
                { icon: Users, title: "Expert Team", desc: "Seasoned professionals" },
                { icon: Globe, title: "Global Network", desc: "International partnerships" },
                { icon: Target, title: "Strategic Focus", desc: "Goal-oriented campaigns" },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="bg-secondary p-6 rounded-lg text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="text-gold" size={24} />
                  </div>
                  <h4 className="font-bold text-foreground mb-1">{item.title}</h4>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <span className="text-gold font-medium tracking-wider uppercase text-sm">Industries We Serve</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              Sector Expertise
            </h2>
            <p className="text-muted-foreground text-lg">
              Deep industry knowledge allows us to speak your language and understand your unique challenges.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {industries.map((industry, index) => (
              <motion.span
                key={industry}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 bg-card rounded-full text-foreground font-medium shadow-sm hover:shadow-md hover:bg-mulberry hover:text-white transition-all duration-300 cursor-default"
              >
                {industry}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-mulberry font-medium tracking-wider uppercase text-sm">Testimonials</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
              What Our Clients Say
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card p-8 rounded-lg shadow-md border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-mulberry fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-foreground italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div>
                  <p className="font-bold text-foreground">{testimonial.author}</p>
                  <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-cobalt-deep relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-mulberry rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-mulberry rounded-full blur-3xl" />
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Transform Your Communications?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
              Let's discuss how 5W Communications can help you achieve your public relations 
              and communications goals. Your story deserves to be heard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Schedule a Consultation
                  <ArrowRight size={20} />
                </Link>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <Link to="/about">Learn About Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}