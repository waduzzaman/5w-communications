import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft, ArrowRight, Share2, Linkedin, Twitter, Facebook, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";

const blogPosts = [
  {
    id: 1,
    slug: "mastering-crisis-communications-2024",
    title: "Mastering Crisis Communications in 2024: A Complete Guide",
    excerpt: "Learn the essential strategies for managing communications during a crisis, from preparation to recovery.",
    content: `
      <p>In today's fast-paced digital environment, crises can emerge and escalate within minutes. The way an organization responds to a crisis can make or break its reputation. This comprehensive guide will walk you through the essential strategies for effective crisis communications.</p>
      
      <h2>Understanding Modern Crises</h2>
      <p>The landscape of crisis communications has evolved dramatically. Social media has accelerated the speed at which information—and misinformation—spreads. Organizations must be prepared to respond quickly while maintaining accuracy and transparency.</p>
      
      <h2>The Four Pillars of Crisis Response</h2>
      <h3>1. Preparation</h3>
      <p>The best crisis management happens before a crisis occurs. This includes developing crisis communication plans, identifying potential risks, training spokespersons, and establishing clear chains of command.</p>
      
      <h3>2. Response</h3>
      <p>When a crisis hits, speed matters—but not at the expense of accuracy. Acknowledge the situation quickly, express empathy, and commit to providing updates as more information becomes available.</p>
      
      <h3>3. Recovery</h3>
      <p>After the immediate crisis has passed, focus on rebuilding trust. This involves transparent communication about lessons learned and concrete steps being taken to prevent similar incidents.</p>
      
      <h3>4. Learning</h3>
      <p>Every crisis provides valuable insights. Conduct thorough post-crisis analyses to identify what worked, what didn't, and how to improve your crisis readiness.</p>
      
      <h2>Key Takeaways</h2>
      <ul>
        <li>Develop comprehensive crisis communication plans before you need them</li>
        <li>Train your team regularly on crisis protocols</li>
        <li>Prioritize transparency and empathy in all communications</li>
        <li>Learn from every crisis to strengthen future responses</li>
      </ul>
      
      <p>At 5W Communications, we help organizations prepare for and navigate crisis situations. Contact us to learn more about our crisis communications services.</p>
    `,
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=600&fit=crop",
    category: "Crisis Management",
    author: "Fatima Ahmed",
    authorRole: "Founder & CEO",
    authorImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop",
    date: "January 15, 2024",
    readTime: "8 min read",
    tags: ["Crisis PR", "Strategy", "Best Practices", "2024"],
  },
  {
    id: 2,
    slug: "digital-pr-trends-reshaping-industry",
    title: "5 Digital PR Trends Reshaping the Industry",
    excerpt: "Discover the latest digital PR trends that are transforming how brands connect with audiences online.",
    content: `
      <p>The digital landscape continues to evolve at a rapid pace, and PR professionals must adapt to stay relevant. Here are five trends that are reshaping the industry in 2024.</p>
      
      <h2>1. AI-Powered Media Monitoring</h2>
      <p>Artificial intelligence is revolutionizing how we track and analyze media coverage. Advanced tools can now identify sentiment, predict trends, and provide real-time insights that inform strategy.</p>
      
      <h2>2. Influencer Partnerships</h2>
      <p>The influencer economy has matured, with brands increasingly seeking authentic partnerships rather than one-off promotions. Micro-influencers with highly engaged niche audiences are often more valuable than mega-influencers.</p>
      
      <h2>3. Video-First Content</h2>
      <p>Short-form video continues to dominate across platforms. PR teams are creating more video content for social media, press releases, and earned media pitches.</p>
      
      <h2>4. Data-Driven Storytelling</h2>
      <p>Data and analytics are becoming central to PR strategy. From identifying story angles to measuring campaign success, data informs every aspect of modern PR.</p>
      
      <h2>5. Purpose-Driven Communications</h2>
      <p>Audiences expect brands to take stands on social issues. Authentic purpose-driven communications can build deeper connections with stakeholders.</p>
    `,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop",
    category: "Digital PR",
    author: "Jennifer Liu",
    authorRole: "Director of Digital",
    authorImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
    date: "January 10, 2024",
    readTime: "6 min read",
    tags: ["Digital", "Trends", "Social Media", "AI"],
  },
];

const relatedPosts = [
  {
    slug: "building-media-relationships",
    title: "Building Lasting Media Relationships",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=250&fit=crop",
    category: "PR Strategy",
  },
  {
    slug: "case-study-tech-startup-launch",
    title: "Case Study: Tech Startup Launch",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=250&fit=crop",
    category: "Case Studies",
  },
];

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Post Not Found</h1>
            <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist.</p>
            <Button variant="mulberry" asChild>
              <Link to="/blog">Back to Blog</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-8 bg-cobalt-deep">
        <div className="container-custom section-padding !pt-0 !pb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-mulberry transition-colors mb-8"
            >
              <ArrowLeft size={18} />
              Back to Blog
            </Link>
            
            <span className="inline-block px-3 py-1 bg-mulberry/20 text-mulberry text-sm font-medium rounded-full mb-4">
              {post.category}
            </span>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 max-w-4xl">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-primary-foreground/70">
              <div className="flex items-center gap-3">
                <img
                  src={post.authorImage}
                  alt={post.author}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-primary-foreground font-medium">{post.author}</p>
                  <p className="text-sm">{post.authorRole}</p>
                </div>
              </div>
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {post.date}
              </span>
              <span className="flex items-center gap-2">
                <User size={16} />
                {post.readTime}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="-mt-8"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full rounded-lg shadow-xl aspect-video object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Main Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-8"
            >
              <div
                className="prose prose-lg max-w-none prose-headings:font-sans prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-mulberry prose-strong:text-foreground prose-li:text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex flex-wrap items-center gap-3">
                  <Tag size={18} className="text-muted-foreground" />
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-secondary text-foreground text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Share */}
              <div className="mt-8 pt-8 border-t border-border">
                <div className="flex items-center gap-4">
                  <span className="font-medium text-foreground flex items-center gap-2">
                    <Share2 size={18} />
                    Share this article
                  </span>
                  <div className="flex gap-3">
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-mulberry hover:text-white transition-colors"
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-mulberry hover:text-white transition-colors"
                    >
                      <Twitter size={18} />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-mulberry hover:text-white transition-colors"
                    >
                      <Facebook size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="sticky top-32 space-y-8"
              >
                {/* Author Card */}
                <div className="bg-card p-6 rounded-lg shadow-md">
                  <h3 className="font-bold text-foreground mb-4">About the Author</h3>
                  <div className="flex items-start gap-4">
                    <img
                      src={post.authorImage}
                      alt={post.author}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-bold text-foreground">{post.author}</p>
                      <p className="text-gold text-sm">{post.authorRole}</p>
                      <p className="text-muted-foreground text-sm mt-2">
                        20+ years in global communications, helping brands tell their stories.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Related Posts */}
                <div className="bg-card p-6 rounded-lg shadow-md">
                  <h3 className="font-bold text-foreground mb-4">Related Articles</h3>
                  <div className="space-y-4">
                    {relatedPosts.map((related) => (
                      <Link
                        key={related.slug}
                        to={`/blog/${related.slug}`}
                        className="group flex gap-4"
                      >
                        <img
                          src={related.image}
                          alt={related.title}
                          className="w-20 h-14 object-cover rounded"
                        />
                        <div>
                          <p className="text-xs text-gold">{related.category}</p>
                          <p className="text-foreground text-sm font-medium group-hover:text-mulberry transition-colors line-clamp-2">
                            {related.title}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-cobalt-deep p-6 rounded-lg">
                  <h3 className="font-bold text-primary-foreground mb-2">Need Communications Support?</h3>
                  <p className="text-primary-foreground/70 text-sm mb-4">
                    Let's discuss how we can help your brand.
                  </p>
                  <Button variant="hero" size="sm" className="w-full" asChild>
                    <Link to="/contact">Get in Touch</Link>
                  </Button>
                </div>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>

      {/* Next/Prev Navigation */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <Button variant="outline" asChild>
              <Link to="/blog">
                <ArrowLeft size={18} />
                Back to All Articles
              </Link>
            </Button>
            <Button variant="mulberry" asChild>
              <Link to="/contact">
                Contact Us
                <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}