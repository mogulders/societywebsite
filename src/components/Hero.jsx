import OrderButton from './OrderButton'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg"
    >
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.04] hero-texture" />

      {/* Content — wide screens use a 3-col grid so Sammy occupies the right dead zone */}
      <div className="relative z-10 w-full max-w-7xl mx-auto pt-20 px-4 sm:px-6 flex items-end justify-center lg:grid lg:grid-cols-[1fr_auto_1fr]">

        {/* Left dead zone — empty on desktop */}
        <div className="hidden lg:block" />

        {/* Center content */}
        <div className="flex flex-col items-center text-center">
        {/* Logo */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 rounded-full bg-society-gold/20 blur-2xl scale-150" />
          <img
            src="/logo.png"
            alt="Society Sandwich Bar and Social Club"
            className="relative w-36 h-36 sm:w-48 sm:h-48 rounded-full border-4 border-society-gold shadow-2xl"
          />
        </div>

        {/* Eyebrow */}
        <p className="section-eyebrow mb-4">Greenville, SC &middot; 18 E. Coffee St.</p>

        {/* Headline */}
        <h1 className="font-display uppercase leading-none text-white mb-2 text-hero-title">
          Society
        </h1>
        <h2 className="font-display uppercase leading-none text-society-gold mb-6 text-hero-subtitle">
          Sandwich Bar &amp; Social Club
        </h2>

        {/* Tagline */}
        <p className="text-white/60 font-body text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Pull up a seat, raise a glass, and be part of the Society — where good food and good company always go hand in hand.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <OrderButton label="Order Online" className="btn-primary" />
          <a href="#menu" className="btn-outline-white">
            View Menu
          </a>
        </div>

        {/* Hours quick-hit */}
        <p className="mt-10 mb-10 text-white/40 text-sm font-body">
          Open Daily &nbsp;&bull;&nbsp; 11:00 AM – 2:00 AM
        </p>
        </div>

        {/* Right dead zone — Sammy Cowboy sits here on desktop */}
        <div className="hidden lg:flex items-end justify-end">
          <img src="/images/art/art-sammy-cowboy.svg" alt="" aria-hidden="true"
            className="w-64 xl:w-80 pointer-events-none select-none" />
        </div>

      </div>
    </section>
  )
}
