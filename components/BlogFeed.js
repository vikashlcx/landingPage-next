import React from "react";
import { ArrowRight, Calendar } from "lucide-react";

const blogPosts = [
  {
    title: "Introducing MasterDEX: Your All-in-One DeFi Gateway",
    excerpt:
      "Discover how MasterDEX is revolutionizing decentralized trading with AI-powered insights and multichain capabilities.",
    date: "Dec 2024",
    category: "Announcement",
  },
  {
    title: "Understanding Cross-Chain Swaps: A Complete Guide",
    excerpt:
      "Learn how cross-chain swaps work and why they're essential for navigating the multichain DeFi landscape.",
    date: "Dec 2024",
    category: "Education",
  },
  {
    title: "AI in DeFi: How Smart Discovery Changes Trading",
    excerpt:
      "Explore how artificial intelligence is transforming token discovery and market analysis in decentralized finance.",
    date: "Nov 2024",
    category: "Insights",
  },
];

function BlogFeed() {
  return (
    <section className="section">
      <div className="section__inner">
        <div className="section__header">
          <h2 className="section__heading">
            Latest from <span className="section__heading-highlight">MasterDEX</span>
          </h2>
          <p className="section__subheading">
            Stay updated with the latest news, insights, and announcements.
          </p>
        </div>

        <div className="blog__grid">
          {blogPosts.map(function (post, index) {
            return (
              <article key={index} className="glass-card blog__card">
                <div className="blog__meta">
                  <span className="blog__badge">{post.category}</span>
                  <span className="blog__date">
                    <Calendar className="blog__date-icon" />
                    {post.date}
                  </span>
                </div>
                <h3 className="blog__title">{post.title}</h3>
                <p className="blog__excerpt">{post.excerpt}</p>
                <div className="blog__read-more">
                  Read more
                  <ArrowRight className="blog__read-more-icon" />
                </div>
              </article>
            );
          })}
        </div>

        <div className="blog__footer">
          <a
            href="https://blog.masterdex.xyz/"
            target="_blank"
            rel="noopener noreferrer"
            className="mdex-button blog__link"
          >
            View All Blogs
            <ArrowRight className="blog__link-icon" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default BlogFeed;
