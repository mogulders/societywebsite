const ART_PIECES = [
  { src: '/images/art/art-sammy-cowboy.svg', rotate: '-rotate-2' },
  { src: '/images/art/art-howie.svg',         rotate: 'rotate-1'  },
  { src: '/images/art/art-ripper.svg',         rotate: '-rotate-1' },
  { src: '/images/art/art-cards.svg',          rotate: 'rotate-3'  },
  { src: '/images/art/art-howie2.svg',         rotate: '-rotate-2' },
  { src: '/images/art/art-orioles-badge.svg',  rotate: 'rotate-2'  },
  { src: '/images/art/art-rope-lettering.svg', rotate: 'rotate-1'  },
  { src: '/images/art/art-orioles-lettering.svg', rotate: '-rotate-1' },
  { src: '/images/art/art-support-dealer.svg', rotate: 'rotate-2'  },
  { src: '/images/art/art-marlboro.svg',       rotate: '-rotate-3' },
  { src: '/images/art/art-win-team.svg',       rotate: 'rotate-1'  },
  { src: '/images/art/art-society-logo.svg',   rotate: '-rotate-2' },
]

export default function FlashSheet() {
  return (
    <section className="bg-[#111111] border-t border-b border-white/5 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <p className="section-eyebrow mb-3">Society Original Art</p>
          <h2 className="font-display uppercase text-white text-2xl md:text-3xl tracking-widest mb-3">Flash Sheet</h2>
          <div className="divider mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {ART_PIECES.map(({ src, rotate }, i) => (
            <div
              key={i}
              className={`flex items-center justify-center p-3 ${rotate} transition-transform duration-300 hover:rotate-0 hover:scale-105`}
            >
              <img
                src={src}
                alt=""
                aria-hidden="true"
                className="w-full h-auto max-h-56 object-contain drop-shadow-lg"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
