import { useState, useMemo } from 'react';
import { Search, SearchX } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { Accordion } from '../components/common/Accordion';
import { CTASection } from '../components/common/CTASection';
import { faqCategories, faqItems } from '../data/faq';

export default function FAQ() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqItems.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <>
      <SEO
        title="Frequently Asked Questions — CircleNest"
        description="Find answers about CircleNest communities, points wallet, committee activities, Number Pulse, number selection, and access."
      />

      <section className="bg-[#FAF9FD] pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-[#E9E5F1]">
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Help Center"
            title="Frequently Asked Questions"
            description="Search or filter by category to learn more about CircleNest."
          />

          {/* Search Input */}
          <div className="mt-10 relative">
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <Search className="pointer-events-none h-5 w-5 text-[#8E899E] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g. points, rooms, Number Pulse)..."
              className="w-full rounded-[16px] border border-[#E2D8FA] bg-white pl-12 pr-4 py-3.5 text-[0.95rem] text-[#171522] placeholder:text-[#8E899E] shadow-xs focus:border-[#7047D7] focus:outline-none focus:ring-2 focus:ring-[#7047D7]/20"
            />
          </div>
        </Container>

        {/* Category Filters */}
        <Container className="mt-6 max-w-5xl">
          <div className="flex flex-wrap justify-center gap-2">
            {faqCategories.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#7047D7] text-white shadow-[0_6px_18px_-6px_rgba(112,71,215,0.5)]'
                      : 'border border-[#E5DCFA] bg-white text-[#422080] hover:bg-[#F3EEFF]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container className="max-w-3xl">
          {filteredFaqs.length > 0 ? (
            <Accordion items={filteredFaqs} />
          ) : (
            <div className="rounded-[24px] border border-[#E9E5F1] bg-white p-12 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F3EEFF] text-[#7047D7]">
                <SearchX className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#171522]">No matching questions</h3>
              <p className="mt-2 text-sm text-[#6D687C]">
                Try a different keyword or reset the category filter to view all FAQs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                }}
                className="mt-5 rounded-full bg-[#F3EEFF] px-5 py-2 text-sm font-semibold text-[#422080] hover:bg-[#EAE1FF] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </Container>
      </section>

      <CTASection />
    </>
  );
}
