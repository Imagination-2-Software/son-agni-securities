import React from 'react';
import { ArrowRight, BookOpen, Clock, Calendar } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blog';
import { SafeImage } from '../ui/SafeImage';
import { Tilt3DCard } from '../cards/Tilt3DCard';

export const BlogSection: React.FC = () => {
  return (
    <section id="blog" className="relative py-20 lg:py-28 dark:bg-[#08090B] bg-[#F4F4F2] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-[2px] bg-[#D71920]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
              SECURITY INSIGHTS & BLOG
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
            INDUSTRY ADVISORY <br />
            <span className="text-[#D71920]">& INTEL.</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
            Expert operational perspectives on private guarding, PSARA regulatory compliance, and risk mitigation across Uttar Pradesh.
          </p>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <Tilt3DCard key={post.id} maxTilt={5} className="h-full">
              <article className="h-full flex flex-col justify-between rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] hover:border-[#D71920] transition-all duration-200 overflow-hidden shadow-sm group">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden w-full dark:bg-[#191C22] bg-zinc-100">
                    <SafeImage
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      overlayOpacity="medium"
                    />
                    <div className="absolute top-3 left-3 z-10">
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider font-bold bg-[#D71920] text-white shadow-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-3 text-[10px] font-mono dark:text-zinc-400 text-zinc-500 mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-base dark:text-white text-zinc-900 group-hover:text-[#D71920] transition-colors leading-snug">
                      {post.title}
                    </h3>

                    <p className="mt-2 text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <div className="pt-3 border-t dark:border-[#292B31] border-zinc-100 flex items-center justify-between text-xs font-semibold text-[#D71920]">
                    <span>Read Advisory</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
};
