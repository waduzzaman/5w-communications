import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, Calendar, User, ArrowRight, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Layout } from "@/components/layout/Layout";

const categories = ["All", "PR Strategy", "Crisis Management", "Digital PR", "Industry Insights", "Case Studies"];

const blogPosts = [
  {
    id: 1,
    slug: "mastering-crisis-communications-2024",
    title: "Mastering Crisis Communications in 2024: A Complete Guide",
    excerpt: "Learn the essential strategies for managing communications during a crisis, from preparation to recovery.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=500&fit=crop",
    category: "Crisis Management",
    author: "Fatima Ahmed",
    date: "January 15, 2024",
    featured: true,
    tags: ["Crisis PR", "Strategy", "Best Practices"],
  },
  {
    id: 2,
    slug: "digital-pr-trends-reshaping-industry",
    title: "5 Digital PR Trends Reshaping the Industry",
    excerpt: "Discover the latest digital PR trends that are transforming how brands connect with audiences online.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    category: "Digital PR",
    author: "Jennifer Liu",
    date: "January 10, 2024",
    featured: false,
    tags: ["Digital", "Trends", "Social Media"],
  },
  {
    id: 3,
    slug: "building-media-relationships",
    title: "Building Lasting Media Relationships: Tips from Industry Experts",
    excerpt: "Expert insights on how to build and maintain valuable relationships with journalists and media outlets.",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=500&fit=crop",
    category: "PR Strategy",
    author: "David Thompson",
    date: "January 5, 2024",
    featured: false,
    tags: ["Media Relations", "Networking", "PR"],
  },
  {
    id: 4,
    slug: "case-study-tech-startup-launch",
    title: "Case Study: How We Launched a Tech Startup to National Coverage",
    excerpt: "An inside look at our comprehensive PR strategy that earned a startup coverage in top-tier publications.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop",
    category: "Case Studies",
    author: "Rashid Khan",
    date: "December 28, 2023",
    featured: false,
    tags: ["Case Study", "Tech", "Startups"],
  },
  {
    id: 5,
    slug: "corporate-communications-best-practices",
    title: "Corporate Communications Best Practices for 2024",
    excerpt: "Essential strategies for aligning internal and external communications in the modern business environment.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
    category: "Industry Insights",
    author: "Fatima Ahmed",
    date: "December 20, 2023",
    featured: false,
    tags: ["Corporate", "Strategy", "2024"],
  },
  {
    id: 6,
    slug: "social-media-crisis-response",
    title: "Responding to a Social Media Crisis: A Step-by-Step Guide",
    excerpt: "A practical guide to handling crisis situations that unfold on social media platforms.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=500&fit=crop",
    category: "Crisis Management",
    author: "Jennifer Liu",
    date: "December 15, 2023",
    featured: false,
    tags: ["Social Media", "Crisis", "Response"],
  },
];

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts.find((post) => post.featured);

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
              Insights & News
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              The 5W Blog
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Expert insights, industry trends, and thought leadership from our communications experts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="section-padding !pb-8 bg-background">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link to={`/blog/${featuredPost.slug}`} className="group block">
                <div className="grid lg:grid-cols-2 gap-8 bg-card rounded-2xl overflow-hidden shadow-lg">
                  <div className="aspect-video lg:aspect-auto overflow-hidden">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <span className="inline-block px-3 py-1 bg-mulberry/10 text-mulberry text-sm font-medium rounded-full w-fit mb-4">
                      Featured
                    </span>
                    <span className="text-sm text-mulberry font-medium mb-2">{featuredPost.category}</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:text-mulberry transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User size={14} />
                        {featuredPost.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {featuredPost.date}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Search and Filter */}
      <section className="section-padding !py-8 bg-background">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-mulberry text-white"
                      : "bg-secondary text-foreground hover:bg-mulberry/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding !pt-8 bg-background">
        <div className="container-custom">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No articles found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts
                .filter((post) => !post.featured)
                .map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link to={`/blog/${post.slug}`} className="group block h-full">
                      <div className="bg-card rounded-lg overflow-hidden shadow-md h-full flex flex-col hover:shadow-xl transition-shadow duration-300">
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                          <span className="text-sm text-gold font-medium mb-2">{post.category}</span>
                          <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-gold transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 flex-1 line-clamp-2">{post.excerpt}</p>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center gap-1 px-2 py-1 bg-secondary text-xs text-muted-foreground rounded"
                              >
                                <Tag size={10} />
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 border-t border-border">
                            <span className="flex items-center gap-1">
                              <User size={14} />
                              {post.author}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {post.date}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
            </div>
          )}

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Articles
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-cobalt-deep rounded-2xl p-10 md:p-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Stay Informed
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for the latest insights in communications, PR trends, and industry news.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
              />
              <Button variant="hero">Subscribe</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}