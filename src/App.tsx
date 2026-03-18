import './index.css'
import { useState, useEffect, useRef } from 'react'

const DEFAULT_CTA_URL = 'https://ship.samcart.com/products/substack-starter-sprint'

/* ─── Fade-up on scroll ─── */
function FadeIn({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className={className} style={{
      transform: visible ? 'translateY(0)' : 'translateY(30px)',
      opacity: visible ? 1 : 0,
      transition: `transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, opacity 0.7s ease ${delay}ms`,
    }}>{children}</div>
  )
}

/* ═══════════════════════════════════════════════════════════
   Section 1: HERO
   ═══════════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="bg-cream border-x-[12px] border-t-[12px] border-orange">
      {/* Substack wordmark + title */}
      <div className="text-center pt-8 pb-4">
        <img src="/images/substack-wordmark.png" alt="Substack" className="h-[38px] mx-auto mb-3 opacity-80" />
        <h1 className="font-display text-[clamp(52px,8vw,88px)] font-black leading-[0.92] tracking-[-0.02em] uppercase">
          Starter Sprint
        </h1>
      </div>

      <div className="w-full h-px bg-black/15 mx-auto max-w-page" />

      {/* Content: left text, right photos */}
      <div className="max-w-page mx-auto px-6 pt-10 pb-8 flex flex-col md:flex-row gap-8 md:gap-10">
        {/* Left column */}
        <div className="flex-1 md:max-w-[48%] pb-4">
          <h2 className="font-serif text-[clamp(26px,3.2vw,38px)] leading-[1.18] mb-5">
            Launch, market, and<br />
            monetize a category-defining<br />
            <strong>newsletter in 14 days.</strong>
          </h2>
          <p className="font-sans text-[14px] text-black/65 leading-relaxed mb-1.5">
            6 live sessions. Built together—with the founders of the
            internet's most successful writing businesses.
          </p>
          <p className="font-sans text-[14px] text-black/65 leading-relaxed mb-8">
            This isn't self-paced content you buy and forget.
            You show up, you do the work, you leave with a
            newsletter—and the replays forever.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#how-it-works" className="inline-block bg-black text-white font-sans text-[13px] font-semibold uppercase tracking-[0.1em] px-8 py-3.5 hover:bg-black/85 transition">
              How It Works
            </a>
            <a href="#pricing" className="inline-block border-2 border-black text-black font-sans text-[13px] font-semibold uppercase tracking-[0.1em] px-8 py-3.5 hover:bg-black hover:text-white transition">
              Reserve Seat
            </a>
          </div>

          <p className="font-sans text-[11px] text-black/45 mt-4">
            Cart opens <strong className="text-black/70">March 9</strong> · Cart closes <strong className="text-black/70">March 15</strong> · <strong className="text-black/70">Limited seats</strong>
          </p>
        </div>

        {/* Right column—headshots */}
        <div className="flex-1 flex gap-3 justify-center md:justify-end">
          <div className="flex flex-col items-start flex-1 max-w-[220px]">
            <div className="w-full aspect-[3/4] rounded overflow-hidden bg-dark/5">
              <img src="/images/cole.png" alt="Dickie Bush" className="w-full h-full object-cover object-top" />
            </div>
            <div className="w-full h-px bg-black/20 mt-2" />
            <span className="font-serif text-[14px] mt-1.5">Dickie Bush</span>
          </div>
          <div className="flex flex-col items-start flex-1 max-w-[220px]">
            <div className="w-full aspect-[3/4] rounded overflow-hidden bg-dark/5">
              <img src="/images/dickie.png" alt="Nicolas Cole" className="w-full h-full object-cover object-top" />
            </div>
            <div className="w-full h-px bg-black/20 mt-2" />
            <span className="font-serif text-[14px] mt-1.5">Nicolas Cole</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   Section 2: HOW IT WORKS
   ═══════════════════════════════════════════════════════════ */
function HowItWorks() {
  const stats = [
    { num: '6', label: 'Live\nSessions', desc: '3 per week over 2 weeks.\n60 minutes each.\nAll held at 3:00 PM ET.' },
    { num: '14', label: 'Days to\nLaunch', desc: 'From blank page to\npositioned, monetized,\nand running newsletter\nin two weeks.' },
    { num: '∞', label: 'Lifetime\nAccess', desc: 'All replays, slides,\ntemplates, .Skills, and\nbonuses yours to\nkeep forever.' },
    { num: '2', label: 'World-Class\nInstructors', desc: 'Dickie Bush and Nicolas\nCole, the people\nbehind the internet\'s\nbiggest writing\nbusinesses.' },
  ]

  return (
    <section id="how-it-works" className="bg-cream border-x-[12px] border-orange pt-0 pb-16 px-6">
      <div className="h-8 -mx-6" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.49) 0%, rgba(0,0,0,0.12) 34%, rgba(0,0,0,0) 100%)' }} />
      <div className="pt-16" />
      <div className="max-w-page mx-auto">
        <p className="font-sans text-[11px] font-bold text-orange uppercase tracking-[0.18em] mb-3">How It Works</p>
        <h2 className="font-serif text-[clamp(28px,3.8vw,42px)] leading-[1.12] mb-3">
          What is the Substack Starter Sprint?
        </h2>
        <div className="w-full h-px bg-black/12 mb-4" />
        <p className="font-sans text-[14px] text-black/60 leading-relaxed mb-10 max-w-[680px]">
          A 14-day live cohort where you build your newsletter from the ground up or relaunch one that stalled. Every session, you leave with something done. Not notes. Not homework. A live deliverable running on your Substack.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-black/10 border border-black/10">
          {stats.map((s, i) => (
            <div key={i} className="bg-cream p-5">
              <span className="font-display text-[clamp(32px,4vw,46px)] font-bold text-orange leading-none block">{s.num}</span>
              <p className="font-sans text-[14px] font-bold mt-1 whitespace-pre-line leading-snug">{s.label}</p>
              <p className="font-sans text-[12px] text-black/55 mt-2 whitespace-pre-line leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   Section 3: IS THIS RIGHT FOR YOU?
   ═══════════════════════════════════════════════════════════ */
function RightForYou() {
  const questions = [
    {
      q: 'Do you want to <em>start a newsletter</em> but keep putting it off?',
      a: "You know you should own your audience. You've read the articles. You've bookmarked the tutorials. You just haven't done it. If you've been \"about to start\" for months, this sprint was built for you. You'll have a live Substack before Session 1 ends.",
    },
    {
      q: 'Do you have a following on social but <em>no email list?</em>',
      a: "X, LinkedIn, Instagram—you've built an audience on rented land. One algorithm change and it's gone. The sprint moves your audience to email, permanently, before the platform makes that decision for you.",
    },
    {
      q: 'Do you have a <em>Substack</em> that never really took off?',
      a: "You started, posted a few times, and went quiet. The sprint is a complete relaunch—better positioning, a real growth strategy, and the systems to stay consistent. Most stalled newsletters don't have a writing problem. They have a positioning problem. We fix that in Session 1.",
    },
    {
      q: 'Do you have a <em>free newsletter</em> but want to go paid?',
      a: "You've built a list but haven't made the jump. You're not sure what to put behind the paywall, how to price it, or how to pitch it. Sessions 4 and 6 were built specifically for this moment.",
    },
    {
      q: 'Do you have a paid newsletter but want <em>more revenue?</em>',
      a: "The revenue isn't where you want it to be. We'll show you how to improve your offer stack, your onboarding, your Notes strategy, and your monetization model and find exactly what's holding your numbers back.",
    },
  ]

  return (
    <section className="bg-dark pt-0 pb-20 px-6">
      <div className="max-w-page mx-auto">
        <div className="-mt-4">
          <img src="/images/substack-logo.svg" alt="" className="w-10 h-10 opacity-30" />
        </div>
        <p className="font-sans text-[11px] font-bold text-orange uppercase tracking-[0.18em] mt-6 mb-3">Is This Right For You?</p>
        <h2 className="font-serif text-[clamp(28px,3.8vw,42px)] text-cream leading-[1.12] mb-10">
          Hmm...let's see...
        </h2>

        <div className="space-y-0 divide-y divide-white/10">
          {questions.map((q, i) => (
            <div key={i} className="py-6">
              <h3
                className="font-serif text-[clamp(19px,2.2vw,24px)] text-cream leading-[1.35] mb-3 [&_em]:not-italic [&_em]:text-orange"
                dangerouslySetInnerHTML={{ __html: q.q }}
              />
              <p className="font-sans text-[13px] text-white/55 leading-relaxed max-w-[680px]">{q.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   Section 4: SESSIONS — WHAT YOU'LL BUILD
   ═══════════════════════════════════════════════════════════ */
function Sessions() {
  const sessions = [
    { num: 1, img: 'session-1.png', title: 'Category Newsletter Positioning', desc: "Pick a category, name it, and claim it before you write a word. You'll nail the credibility angle that makes readers say 'this is exactly what I've been looking for.'", skill: 'Your newsletter name, subtitle, and a positioning statement that owns your niche.' },
    { num: 2, img: 'session-2.png', title: 'Irresistible Newsletter Offer Stack', desc: "Every subscriber needs a reason to sign up and a reason to pay. The offer stack you build here gives them both: instant free bonuses, a paid upgrade path, and a subscriber value ladder that starts converting immediately.", skill: 'A complete free and paid offer stack live on your Substack.' },
    { num: 3, img: 'session-3.png', title: 'Writing Your Onboarding Sequence For Substack', desc: "Set up Substack for revenue from the start. Paid tiers, your About page, and the automated welcome sequence that turns every new free subscriber into a warm lead before your next post lands.", skill: 'A fully configured Substack, paid setup live, and your welcome sequence running automatically.' },
    { num: 4, img: 'session-4.png', title: 'Creating a Native Educational Email Course for Paid Subscribers', desc: "Free subscribers don't convert on their own. In this session, we'll give you the copywriting and paywall strategy that makes going paid feel like the obvious next move for your readers.", skill: 'A paywall strategy and paid subscriber plan ready before your first upgrade arrives.' },
    { num: 5, img: 'session-7.png', title: 'Newsletter Copywriting Secrets', desc: "Notes is the fastest organic growth lever on Substack. Build a strategy that pulls new subscribers from Substack's own discovery feed every week.", skill: 'A Notes traffic strategy and a 30-day content calendar ready to publish.' },
    { num: 6, img: 'session-5.png', title: 'Storyteller Writing With Claude Cowork', desc: "Map every revenue lever your newsletter has: paid tiers, a founding member window, and product launches sold to a list you own. Then build a Claude Cowork .Skill trained on your writing so the newsletter that used to take 3 hours takes 45 minutes.", skill: 'A monetization plan and a custom AI writing tool trained on your voice.' },
    { num: 7, img: 'session-6.png', title: 'Building Your Starter Traffic Strategy', desc: "Build a Notes traffic strategy, your first content calendar, and the organic growth playbook to fill your funnel without paid ads.", skill: 'A 30-day content calendar and traffic strategy ready to execute.' },
    { num: 8, img: 'session-8.png', title: 'Substack Monetization Mastery', desc: "Map every revenue lever your newsletter has: paid tiers, founding members, and product launches. Build a revenue roadmap that scales from day one.", skill: 'A monetization plan with pricing, tier structure, and launch timeline.' },
  ]

  return (
    <section className="bg-cream py-20 px-6">
      <div className="max-w-page mx-auto">
        <p className="font-sans text-[11px] font-bold text-orange uppercase tracking-[0.18em] mb-3">The Sessions</p>
        <h2 className="font-serif text-[clamp(28px,3.8vw,42px)] leading-[1.12] mb-3">
          Here's what you'll build.
        </h2>
        <p className="font-sans text-[13px] text-black/55 mb-10">
          All sessions are 60 minutes · Kickoff: Monday, March 16 · 3:00 PM ET
        </p>

        <div className="space-y-0 divide-y divide-black/10">
          {sessions.map((s) => (
            <div key={s.num} className="py-6 flex flex-col md:flex-row gap-4 md:gap-8">
              <div className="md:w-[140px] flex-shrink-0">
                <img src={`/images/${s.img}`} alt={`Session ${s.num}`} className="w-36 h-36 rounded-lg object-cover shadow-sm" />
              </div>
              <div className="flex-1">
                <span className="font-sans text-[10px] font-bold text-orange uppercase tracking-[0.18em]">Session {s.num}</span>
                <h3 className="font-serif text-[clamp(17px,2vw,21px)] font-normal leading-[1.3] mt-0.5 mb-2">{s.title}</h3>
                <p className="font-sans text-[13px] text-black/55 leading-relaxed mb-2">{s.desc}</p>
                <p className="font-sans text-[12px] text-black/45">
                  <span className="text-orange font-semibold">→ You leave with:</span> {s.skill}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mid-page CTA */}
        <div className="mt-20 text-center">
          <h2 className="font-serif text-[clamp(28px,4vw,46px)] leading-[1.12] mb-6">
            This isn't self-paced content<br />you buy and forget.
          </h2>
          <div className="w-32 h-px bg-black/20 mx-auto mb-6" />
          <p className="font-sans text-[15px] font-semibold leading-relaxed">
            We build <span className="text-orange">together</span>. You show up.<br />
            You leave with <span className="text-orange">a system</span>.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   Section 5: FREE BONUSES
   ═══════════════════════════════════════════════════════════ */
function Bonuses() {
  const bonuses = [
    { num: 1, title: 'Big Substack FAQ File', desc: "Every question you'll have about Substack—answered. Built from hundreds of real student questions so you never waste time searching.", value: '$99', img: 'bonus-1.png' },
    { num: 2, title: 'Design Secrets', desc: 'Cover art, logo placement, color palette, and the subtle visual choices that make a newsletter look established—even before it has thousands of subscribers.', value: '$149', img: 'bonus-2.png' },
    { num: 3, title: 'Substack Notes Swipe File', desc: 'The exact Notes formats that drive follows, subscribers, and engagement. Stop staring at the blank Notes field. Steal what works.', value: '$99', img: 'bonus-3.png' },
    { num: 4, title: 'Substack Sequence Writer', desc: 'A plug-and-play system for writing your email sequences—welcome emails, re-engagement emails, paid upgrade pitches without starting from scratch.', value: '$149', img: 'bonus-4.png' },
  ]

  return (
    <section className="bg-dark py-20 px-6">
      <div className="max-w-page mx-auto">
        <p className="font-sans text-[11px] font-bold text-orange uppercase tracking-[0.18em] mb-3">Free Bonuses Included</p>
        <h2 className="font-serif text-[clamp(28px,3.8vw,42px)] text-cream leading-[1.12] mb-3">
          Everything you need to launch and<br />stay consistent.
        </h2>
        <div className="w-full h-px bg-white/10 mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {bonuses.map((b) => (
            <div key={b.num} className="bg-white/[0.04] border border-white/10 rounded-lg p-5 flex flex-col">
              <div className="flex items-start gap-4 mb-3">
                <img src={`/images/${b.img}`} alt={b.title} className="w-28 h-36 object-contain flex-shrink-0 rounded" />
                <div>
                  <span className="font-sans text-[10px] font-bold text-orange uppercase tracking-[0.18em]">Bonus #{b.num}</span>
                  <h3 className="font-serif text-[18px] font-bold text-cream mt-0.5 leading-snug">{b.title}</h3>
                </div>
              </div>
              <p className="font-sans text-[13px] text-white/50 leading-relaxed mb-3 flex-1">{b.desc}</p>
              <p className="font-serif text-[16px] font-bold text-cream">{b.value} value</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   Section 6: INSTRUCTORS
   ═══════════════════════════════════════════════════════════ */
function Instructors() {
  return (
    <section className="bg-cream py-20 px-6">
      <div className="max-w-page mx-auto">
        <p className="font-sans text-[11px] font-bold text-orange uppercase tracking-[0.18em] mb-3">Meet Your Instructors</p>
        <h2 className="font-serif text-[clamp(26px,3.5vw,38px)] leading-[1.12] mb-3">
          Built by people who actually build<br />newsletters for a living.
        </h2>
        <p className="font-sans text-[14px] text-black/55 mb-12">Everything <span className="underline decoration-black/30 underline-offset-2">we teach</span>, we <span className="underline decoration-black/30 underline-offset-2">use ourselves</span>.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Nicolas Cole */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 flex-shrink-0 overflow-hidden rounded-full border-2 border-orange">
                <img src="/images/cole-headshot.png" alt="Nicolas Cole" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-display text-[18px] font-bold uppercase tracking-wide leading-tight">Nicolas Cole</h4>
                <p className="font-sans text-[10px] font-bold text-orange uppercase tracking-[0.15em] mt-0.5">Co-Founder, Premium Ghostwriting Academy</p>
              </div>
            </div>
            <div className="border-t border-black/10 pt-4">
              <p className="font-sans text-[13px] text-black/65 leading-relaxed mb-3">
                Author of the best-selling book <em className="font-semibold not-italic">The Art & Business of Online Writing</em>.
                Founder of the first ghostwriting agency for Silicon Valley founders & executives.
              </p>
              <p className="font-sans text-[13px] text-black/65 leading-relaxed mb-3">
                10+ years writing online. 400+ columns for Inc. Magazine.
                Cole pioneered the frameworks that made short-form writing go viral and has spent the last five years building four category-defining newsletters.
              </p>
              <p className="font-serif text-[13px] text-orange italic">
                He runs Write With AI, the #1-ranked AI writing newsletter.
              </p>
            </div>
          </div>

          {/* Dickie Bush */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 flex-shrink-0 overflow-hidden rounded-full border-2 border-orange">
                <img src="/images/dickie-headshot.png" alt="Dickie Bush" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-display text-[18px] font-bold uppercase tracking-wide leading-tight">Dickie Bush</h4>
                <p className="font-sans text-[10px] font-bold text-orange uppercase tracking-[0.15em] mt-0.5">Co-Founder, Ship 30 for 30</p>
              </div>
            </div>
            <div className="border-t border-black/10 pt-4">
              <p className="font-sans text-[13px] text-black/65 leading-relaxed mb-3">
                Former Wall Street trader at BlackRock turned Digital Writer & Digital Entrepreneur. Creator of Ship 30 for 30—the fastest-growing cohort-based writing program on the internet.
              </p>
              <p className="font-sans text-[13px] text-black/65 leading-relaxed mb-3">
                In January 2020, Dickie made a bet: write one short-form piece every day for 30 days. That challenge became a writing cohort that's helped 10,000+ people find their voice online—and a newsletter empire that followed.
              </p>
              <p className="font-serif text-[13px] text-orange italic">
                His frameworks power millions of posts across the internet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   Section 7: NEWSLETTER PROOF
   ═══════════════════════════════════════════════════════════ */
function NewslettersProof() {
  const newsletters = [
    {
      name: 'Category Pirates',
      desc: 'The leading newsletter on Category Design',
      stats: ['Top 10 Business Newsletter on Substack', '30,000+ free subscribers', '$150,000+/yr in paid subscriptions'],
    },
    {
      name: 'Write With AI',
      desc: 'The #1 paid education newsletter on Substack',
      stats: ['100,000+ free subscribers', '$400,000+/yr in paid subscriptions'],
    },
    {
      name: 'Start Writing Online',
      desc: 'The leading newsletter on how to Start Writing Online',
      stats: ['100,000+ free subscribers', 'The engine of Ship 30 for 30'],
    },
    {
      name: 'Start Ghostwriting',
      desc: 'The leading newsletter on how to Start Ghostwriting',
      stats: ['100,000+ free subscribers', 'The engine of Premium Ghostwriting Academy, an 8-figure business'],
    },
  ]

  return (
    <section className="bg-yellow py-20 px-6">
      <div className="max-w-page mx-auto">
        <h2 className="font-serif text-[clamp(26px,3.5vw,38px)] leading-[1.12] mb-12 text-center">
          Our Newsletters—Proof We Know<br />What We're Talking About
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {newsletters.map((nl) => (
            <div key={nl.name} className="border-t-2 border-black pt-4">
              <h4 className="font-sans text-[16px] font-bold mb-1">{nl.name}</h4>
              <p className="font-sans text-[12px] text-black/55 mb-3">{nl.desc}</p>
              <ul className="list-disc list-inside space-y-1">
                {nl.stats.map((s, i) => (
                  <li key={i} className="font-sans text-[12px] text-black/75">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   Section 8: PRICING
   ═══════════════════════════════════════════════════════════ */
function Pricing({ ctaUrl }: { ctaUrl: string }) {
  const valueItems = [
    { name: '6 Live Sessions with Dickie Bush & Nicolas Cole', price: '$800' },
    { name: 'Session Replays + Slide Decks', price: '$200' },
    { name: 'Substack Templates Pack', price: '$99' },
    { name: 'Newsletter Writing .Skill', price: '$150' },
    { name: 'Notes Traffic .Skill', price: '$150' },
    { name: 'BONUS: Big Substack FAQ File', price: '$99' },
    { name: 'BONUS: Design Secrets', price: '$149' },
    { name: 'BONUS: Substack Notes Swipe File', price: '$99' },
    { name: 'BONUS: Substack Sequence Writer', price: '$99' },
  ]

  return (
    <section id="pricing" className="bg-cream py-20 px-6 border-t border-black/10">
      <div className="max-w-page mx-auto text-center">
        <h2 className="font-serif text-[clamp(28px,4vw,44px)] leading-[1.12] mb-4">
          This isn't self-paced content<br />you buy and forget.
        </h2>
        <div className="w-32 h-px bg-black/20 mx-auto mb-8" />

        {/* Price hero */}
        <div className="mb-8">
          <p className="font-sans text-[11px] font-bold text-black/45 uppercase tracking-[0.18em] mb-2">Your Price</p>
          <p className="font-display text-[clamp(56px,10vw,96px)] font-black leading-none text-dark">$800</p>
        </div>

        {/* Value breakdown table */}
        <div className="inline-block bg-white rounded-xl shadow-lg px-8 py-6 mb-10 text-left w-full max-w-[560px]">
          {valueItems.map((item, i) => (
            <div key={i} className={`flex justify-between items-center py-2.5 gap-8 ${i < valueItems.length - 1 ? 'border-b border-black/8' : 'border-b border-black/8'}`}>
              <span className="font-sans text-[12px] text-black/70">{item.name}</span>
              <span className="font-sans text-[12px] text-black/50 flex-shrink-0">{item.price}</span>
            </div>
          ))}
          <div className="flex justify-between items-center pt-3">
            <span className="font-sans text-[12px] font-bold">Total Value</span>
            <span className="font-serif text-[22px] font-bold">$1,845</span>
          </div>
        </div>

        <div className="mb-4">
          <a href={ctaUrl} className="inline-block bg-orange text-white font-sans text-[14px] font-bold uppercase tracking-[0.08em] px-16 py-4 rounded-lg hover:bg-orange/90 transition shadow-lg shadow-orange/20">
            Join the Substack Starter Sprint →
          </a>
        </div>

        <p className="font-sans text-[11px] text-black/35 mt-4">
          Cart opens March 9 · Cart closes March 15 · Kickoff Monday March 16 · Limited seats
        </p>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   Section 9: READY TO BUILD + GUARANTEE
   ═══════════════════════════════════════════════════════════ */
function ReadyToBuild({ ctaUrl }: { ctaUrl: string }) {
  return (
    <section className="bg-dark-deep py-20 px-6">
      <div className="max-w-page mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left: Guarantee */}
          <div className="border-t border-white/10 pt-6">
            <p className="font-sans text-[10px] font-bold text-orange uppercase tracking-[0.18em] mb-3">First-Week Guarantee</p>
            <h3 className="font-serif text-[22px] text-cream mb-4 leading-snug">7-Day Money-Back Guarantee</h3>
            <p className="font-sans text-[13px] text-white/45 leading-relaxed">
              If in the first session of the bootcamp you show up,
              do the work, and decide this isn't what you expected—just let us know within 7 days and
              we'll give you a full refund.
              No questions asked.
            </p>
            <div className="border-t border-white/10 mt-6" />
          </div>

          {/* Right: CTA */}
          <div className="text-center md:text-left">
            <h2 className="font-serif text-[clamp(34px,5vw,46px)] text-cream leading-[1.08] mb-6">
              Ready to Build?
            </h2>
            <a href={ctaUrl} className="inline-block bg-orange text-white font-sans text-[14px] font-bold uppercase tracking-[0.08em] px-12 py-4 rounded-lg hover:bg-orange/90 transition shadow-lg shadow-orange/20 mb-6">
              Join the Bootcamp—$800 →
            </a>
            <p className="font-sans text-[12px] text-white/35 leading-relaxed">
              March 16 – March 27, 2026<br />
              Limited seats<br />
              Lifetime access to all materials
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   Section 10: FAQ
   ═══════════════════════════════════════════════════════════ */
function FAQ() {
  const faqs = [
    { q: "What if I'm not tech-savvy?", a: "That's totally fine. You don't need any technical skills. Every session walks through exactly what to do step-by-step. If you can open a browser and type, you can do this." },
    { q: "What if I can't attend live?", a: "Every session is recorded and the replay goes up quickly after the live ends. You'll also get the full slide deck. Showing up live is where the real value is—real-time Q&A can't be replicated in a replay." },
    { q: "Do I need writing experience?", a: "Not at all. The sprint starts from zero—how to position your newsletter, how to set it up technically, how to write your first content. No experience required." },
    { q: "I already have a newsletter. Is this still for me?", a: "Yes—especially Sessions 2, 4, 5, and 6. If your newsletter isn't growing or converting to paid the way you want, the issue is almost always positioning, offer stack, or monetization architecture." },
    { q: "I thought I could just start for free on Substack—how is this different?", a: "Starting on Substack is free. Knowing how to position, grow, and monetize a newsletter takes strategy. This sprint gives you the playbook and accountability to do it right the first time." },
    { q: "How is this different from Ship 30 for 30?", a: "Ship 30 teaches you how to write and publish on social platforms. The sprint teaches you how to move that audience to email and monetize it. They're complementary—Ship 30 builds your voice, the sprint builds your newsletter business." },
    { q: "Is it $800 in one payment or a monthly fee?", a: "One payment. $800 total. No recurring charges. You get lifetime access to everything—sessions, replays, bonuses, and all future updates." },
    { q: "Can I get a refund?", a: "Yes. If you show up to the first session, do the work, and decide it's not for you—let us know within 7 days for a full refund. No questions asked." },
  ]

  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="bg-dark-deep py-20 px-6">
      <div className="max-w-page mx-auto">
        <h2 className="font-serif text-[clamp(28px,3.8vw,42px)] text-cream leading-[1.12] mb-10">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-white/10">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left bg-transparent border-none cursor-pointer group"
              >
                <span className="font-serif text-[17px] text-cream font-medium pr-4 group-hover:text-orange transition-colors">{faq.q}</span>
                <span className="text-cream/40 text-[18px] flex-shrink-0 font-mono transition-transform" style={{ transform: open === i ? 'rotate(45deg)' : 'none' }}>+</span>
              </button>
              <div style={{ maxHeight: open === i ? '200px' : '0', opacity: open === i ? 1 : 0, overflow: 'hidden', transition: 'max-height 0.3s ease, opacity 0.25s ease' }}>
                <p className="font-sans text-[13px] text-white/50 leading-relaxed pb-5 pr-8">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <img src="/images/substack-wordmark.png" alt="Substack" className="h-5 mx-auto mb-3 opacity-20 invert" />
          <p className="font-sans text-[11px] text-white/25">© 2026 Substack Starter Sprint. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   APP
   ═══════════════════════════════════════════════════════════ */
export default function App({ withFbPixel = false, ctaUrl = DEFAULT_CTA_URL }: { withFbPixel?: boolean; ctaUrl?: string }) {
  const pixelLoaded = useRef(false)
  useEffect(() => {
    if (!withFbPixel || pixelLoaded.current) return
    pixelLoaded.current = true
    const script = document.createElement('script')
    script.innerHTML = `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window,document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '1262296197955979');
      fbq('track', 'PageView');
    `
    document.head.appendChild(script)
  }, [withFbPixel])

  return (
    <main className="min-h-screen">
      <Hero />
      <FadeIn><HowItWorks /></FadeIn>
      <FadeIn><RightForYou /></FadeIn>
      <FadeIn><Sessions /></FadeIn>
      <FadeIn><Bonuses /></FadeIn>
      <FadeIn><Instructors /></FadeIn>
      <FadeIn><NewslettersProof /></FadeIn>
      <FadeIn><Pricing ctaUrl={ctaUrl} /></FadeIn>
      <FadeIn><ReadyToBuild ctaUrl={ctaUrl} /></FadeIn>
      <FadeIn><FAQ /></FadeIn>
    </main>
  )
}
