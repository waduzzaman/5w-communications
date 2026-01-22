import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Target, Shield, Globe, TrendingUp, Megaphone, Calendar, 
  ArrowRight, CheckCircle2, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import servicesBg from "@/assets/services-bg.jpg";

const services = [
  {
    id: "pr-strategy",
    icon: Target,
    title: "PR Strategy & Media Relations",
    description: "Build meaningful relationships with the media and craft narratives that resonate with your target audiences.",
    benefits: [
      "Strategic media outreach and placement",
      "Press release writing and distribution",
      "Media training for spokespersons",
      "Relationship building with key journalists",
    ],
    useCases: [
      "Product launches and announcements",
      "Thought leadership positioning",
      "Industry recognition campaigns",
      "Executive visibility programs",
    ],
  },
  {
    id: "corporate-communications",
    icon: Megaphone,
    title: "Corporate Communications",
    description: "Align your internal and external messaging to build a cohesive corporate identity and engage all stakeholders.",
    benefits: [
      "Internal communications strategy",
      "Stakeholder engagement programs",
      "Annual reports and corporate publications",
      "Change management communications",
    ],
    useCases: [
      "Mergers and acquisitions",
      "Organizational restructuring",
      "Leadership transitions",
      "Employee engagement initiatives",
    ],
  },
  {
    id: "brand-reputation",
    icon: TrendingUp,
    title: "Brand & Reputation Management",
    description: "Build, protect, and enhance your brand's reputation in an ever-evolving media landscape.",
    benefits: [
      "Brand positioning and messaging",
      "Reputation monitoring and analysis",
      "Competitive intelligence",
      "Brand perception research",
    ],
    useCases: [
      "Brand refresh or rebrand",
      "Market entry communications",
      "Reputation recovery",
      "Brand differentiation",
    ],
  },
  {
    id: "digital-pr",
    icon: Globe,
    title: "Digital PR & Social Media Strategy",
    description: "Engage audiences across digital platforms with integrated campaigns that drive measurable results.",
    benefits: [
      "Social media strategy and management",
      "Influencer partnerships",
      "Digital content creation",
      "Online reputation management",
    ],
    useCases: [
      "Social media launches",
      "Viral marketing campaigns",
      "Online community building",
      "Digital crisis response",
    ],
  },
  {
    id: "crisis",
    icon: Shield,
    title: "Crisis Communications",
    description: "Protect your organization's reputation with strategic crisis management and rapid response protocols.",
    benefits: [
      "Crisis preparedness planning",
      "Rapid response protocols",
      "Stakeholder communications",
      "Post-crisis reputation recovery",
    ],
    useCases: [
      "Product recalls",
      "Data breaches",
      "Executive misconduct",
      "Operational incidents",
    ],
  },
  {
    id: "events",
    icon: Calendar,
    title: "Event & Campaign Communications",
    description: "Maximize the impact of your events and campaigns with strategic communications planning.",
    benefits: [
      "Event communications strategy",
      "Pre and post-event media outreach",
      "Campaign development and execution",
      "Measurement and reporting",
    ],
    useCases: [
      "Product launches",
      "Trade shows and conferences",
      "Award ceremonies",
      "Anniversary celebrations",
    ],
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "We begin by understanding your business, objectives, and target audiences through in-depth research and consultation.",
  },
  {
    step: "02",
    title: "Strategy",
    description: "Based on our insights, we develop a tailored communications strategy aligned with your goals.",
  },
  {
    step: "03",
    title: "Execution",
    description: "Our team implements the strategy with precision, managing all aspects of campaign delivery.",
  },
  {
    step: "04",
    title: "Measurement",
    description: "We track results against KPIs and provide detailed reporting on campaign performance.",
  },
];

export default function Services() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-cobalt-deep relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${servicesBg})` }}
        />
        <div className="absolute inset-0 bg-cobalt-deep/80" />
        
        <div className="container-custom section-padding !pt-0 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-2 bg-mulberry/20 text-mulberry text-sm font-medium rounded-full mb-6">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Comprehensive Communications Solutions
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              From strategic planning to flawless execution, we offer a full spectrum of 
              public relations and communications services tailored to your needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-start ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-16 h-16 bg-mulberry/10 rounded-lg flex items-center justify-center mb-6">
                    <service.icon className="text-mulberry" size={32} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                      <Sparkles className="text-mulberry" size={20} />
                      Key Benefits
                    </h3>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <CheckCircle2 className="text-mulberry flex-shrink-0 mt-1" size={18} />
                          <span className="text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button variant="mulberry" asChild>
                    <Link to="/contact">
                      Discuss Your Needs
                      <ArrowRight size={18} />
                    </Link>
                  </Button>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="bg-secondary p-8 rounded-lg">
                    <h3 className="text-lg font-bold text-foreground mb-4">Use Cases</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {service.useCases.map((useCase) => (
                        <div
                          key={useCase}
                          className="bg-card p-4 rounded-lg text-center"
                        >
                          <p className="text-foreground font-medium text-sm">{useCase}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-gold font-medium tracking-wider uppercase text-sm">How We Work</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              Our Process
            </h2>
            <p className="text-muted-foreground text-lg">
              A proven methodology that delivers results consistently.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-card p-8 rounded-lg shadow-md h-full">
                  <span className="text-5xl font-bold text-mulberry/20">{step.step}</span>
                  <h3 className="text-xl font-bold text-foreground mt-4 mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-mulberry/30" />
                )}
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
              Ready to Elevate Your Communications?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
              Let's discuss how our services can help you achieve your goals. 
              Schedule a consultation with our team today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Start a Conversation
                  <ArrowRight size={20} />
                </Link>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <Link to="/about">About Our Team</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}