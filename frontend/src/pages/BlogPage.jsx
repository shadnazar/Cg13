import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { blogPosts } from '../mock';

const BlogPage = () => {
  const navigate = useNavigate();

  return (
    <div className="px-5 py-8 pb-12">
      <div className="mb-8">
        <h1
          className="text-3xl font-bold text-slate-900 mb-2 tracking-tight"
          style={{ fontFamily: 'Outfit, sans-serif' }}
          data-testid="blog-title"
        >
          Skincare Science
        </h1>
        <p className="text-base text-slate-600">Expert insights and clinical research</p>
      </div>

      <div className="space-y-6">
        {blogPosts.map((post) => (
          <div
            key={post.id}
            onClick={() => navigate(`/blog/${post.id}`)}
            className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] active:scale-95 cursor-pointer"
            data-testid={`blog-post-${post.id}`}
          >
            <div className="aspect-video bg-slate-50 overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-semibold text-sky-600 bg-sky-50 px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="w-3 h-3" />
                  {post.readTime}
                </div>
              </div>
              <h2
                className="text-xl font-bold text-slate-900 mb-2 tracking-tight"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                {post.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">{new Date(post.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                <button className="text-sky-500 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all duration-300">
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;