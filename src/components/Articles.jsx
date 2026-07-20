import React from 'react';
import { ARTICLES } from '../data/portfolioData';

const ExternalLinkIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const ArticleCard = ({ article, aosDelay }) => (
  <div 
    data-aos="fade-up"
    data-aos-delay={aosDelay}
    className="relative rounded-2xl p-[1px] group transition-all duration-500 bg-white/10 hover:bg-white/20"
  >
    <div className="rounded-2xl p-6 md:p-8 h-full backdrop-blur-md transition-all duration-500 bg-[#111111]/90 group-hover:bg-[#111111]/80">
      
      {/* Title */}
      <h3 className="text-xl md:text-2xl font-black text-white tracking-tight mb-2">{article.title}</h3>
      {article.subtitle && <h4 className="text-lg text-red-400 font-medium mb-4">{article.subtitle}</h4>}

      {/* Intro */}
      <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6 font-medium">
        {article.intro}
      </p>

      {/* Action Button */}
      <div className="flex flex-wrap gap-3">
        {article.url && (
          <a 
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff2a2a] text-white text-sm font-semibold hover:bg-red-600 hover:shadow-[0_0_20px_rgba(255,42,42,0.4)] transition-all duration-300"
          >
            <ExternalLinkIcon />
            Read Article
          </a>
        )}
      </div>
    </div>
  </div>
);

const Articles = () => {
  return (
    <section id="articles" className="bg-[#0a0a0a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20">
          <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-sm text-white/60 font-bold mb-8 shadow-sm bg-white/5 backdrop-blur-sm">
            My Writing
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight">
            Articles &<br className="hidden md:block" /> Publications
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-lg font-medium leading-relaxed">
            Insights, tutorials, and my journey through web development.
          </p>
        </div>

        {/* Article Cards */}
        <div className="flex flex-col gap-6 md:gap-8">
          {ARTICLES.map((article, index) => (
            <ArticleCard 
              key={index} 
              article={article} 
              aosDelay={String((index + 1) * 100)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;
