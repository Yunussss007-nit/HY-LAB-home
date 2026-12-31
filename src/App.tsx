import { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { AppTile } from './components/AppTile';
import { CATEGORY_TABS, HY_LAB_APPS, type AppCategory } from './data/apps';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<AppCategory>('all');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const visibleApps = useMemo(() => {
    if (activeCategory === 'all') {
      return HY_LAB_APPS;
    }
    return HY_LAB_APPS.filter((app) => app.category === activeCategory);
  }, [activeCategory]);

  const jumpToCollection = (category?: AppCategory) => {
    if (category) {
      setActiveCategory(category);
    }
    const section = document.getElementById('collection');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#141413]">
      {/* Top Bar Contract: 3 zones, single row */}
      <header className="sticky top-0 z-30 border-b border-[#E5E2DA]/90 bg-[#F6F5F1]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
          >
            HY-Lab
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm font-medium text-[#57554E] md:flex"
          >
            <button
              type="button"
              onClick={() => jumpToCollection('all')}
              className="cursor-pointer transition-colors duration-150 hover:text-[#141413] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
            >
              Collection
            </button>
            <button
              type="button"
              onClick={() => jumpToCollection('creative')}
              className="cursor-pointer transition-colors duration-150 hover:text-[#141413] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
            >
              Creative
            </button>
            <button
              type="button"
              onClick={() => jumpToCollection('games')}
              className="cursor-pointer transition-colors duration-150 hover:text-[#141413] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
            >
              Games
            </button>
            <a
              href="#about"
              className="transition-colors duration-150 hover:text-[#141413] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
            >
              About
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => jumpToCollection('all')}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#141413] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              Explore Apps
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="mx-auto max-w-[1200px] px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-16">
          <div className="max-w-3xl">
            <h1
              className="font-display text-[clamp(3rem,7vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#141413]"
              style={{ textWrap: 'balance' }}
            >
              HY-Lab
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#3F3E38] sm:text-xl">
              One studio for photo and video editing, everyday PDF &amp; passport tools,
              typographic portraits, AR action, and 20 classic board games. Every app in
              HY-Lab is built to be fast, simple, and ready the moment you tap in.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#615F57] sm:text-sm tabular-nums">
              <span>6 Live Web Apps</span>
              <span aria-hidden="true">·</span>
              <span>Independent Digital Studio</span>
              <span aria-hidden="true">·</span>
              <span>Tap any tile to launch directly</span>
            </div>
          </div>
        </section>

        {/* Interactive Filter Toolbar & Tiles */}
        <section
          id="collection"
          aria-labelledby="collection-heading"
          className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-[#E5E2DA] px-5 py-12 sm:px-8 sm:py-16"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="collection-heading"
                className="font-display text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl"
              >
                Explore the Suite
              </h2>
              <p className="mt-1.5 text-sm text-[#615F57]">
                Select any tile below to jump straight to its live website.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Functional segmented category filter */}
              <div
                role="tablist"
                aria-label="Filter apps by category"
                className="inline-flex items-center gap-1 rounded-xl border border-[#E5E2DA] bg-[#ECEAE3] p-1"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`min-h-[36px] cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                        isActive
                          ? 'bg-white text-[#141413] shadow-[0_1px_2px_rgba(20,20,19,0.08)]'
                          : 'text-[#57554E] hover:text-[#141413]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Layout view switcher */}
              <div
                className="inline-flex items-center gap-1 rounded-xl border border-[#E5E2DA] bg-[#ECEAE3] p-1"
                aria-label="Change layout view"
              >
                <button
                  type="button"
                  onClick={() => setLayout('grid')}
                  aria-label="Grid view"
                  aria-pressed={layout === 'grid'}
                  className={`inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    layout === 'grid'
                      ? 'bg-white text-[#141413] shadow-[0_1px_2px_rgba(20,20,19,0.08)]'
                      : 'text-[#57554E] hover:text-[#141413]'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('list')}
                  aria-label="List view"
                  aria-pressed={layout === 'list'}
                  className={`inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    layout === 'list'
                      ? 'bg-white text-[#141413] shadow-[0_1px_2px_rgba(20,20,19,0.08)]'
                      : 'text-[#57554E] hover:text-[#141413]'
                  }`}
                >
                  <List className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {layout === 'grid' ? (
            <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleApps.map((app) => (
                <AppTile key={app.id} app={app} layout="grid" />
              ))}
            </div>
          ) : (
            <div className="mt-8 border-t border-[#E4E1D9]">
              {visibleApps.map((app) => (
                <AppTile key={app.id} app={app} layout="list" />
              ))}
            </div>
          )}
        </section>

        {/* Quiet About / Craft Section */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-[#E5E2DA] px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2
                id="about-heading"
                className="font-display text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                One quiet home for sharp, useful ideas.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <h3 className="text-base font-semibold text-[#141413]">Purposeful Craft</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57554E]">
                  Every project solves one clear job without bloated menus or unnecessary noise.
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#141413]">Instant Access</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57554E]">
                  Open any tile on phone or desktop and step straight into the live experience.
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#141413]">Built to Grow</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57554E]">
                  From editors and document tools to AR and classic board games, every app earns its place.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#E5E2DA] bg-[#EFECE5]/60">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-base font-bold tracking-tight text-[#141413]">HY-Lab</p>
            <p className="mt-1 text-xs text-[#615F57]">
              Creative tools &amp; web experiences — © {new Date().getFullYear()} HY-Lab.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#57554E]">
            {HY_LAB_APPS.map((app) => (
              <a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-[#1D4ED8] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                {app.name}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
