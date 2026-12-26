import { Link } from 'react-router-dom'
import { SOCIALS, TELEGRAM_URL } from '../lib/links'
import { GAMES, MOMENTS, MONTHS, THANKS, VENUES, WALL } from '../lib/review2026'

const photoModules = import.meta.glob('../assets/review2026/*.webp', { eager: true, import: 'default' })
const photo = stem => photoModules[`../assets/review2026/${stem}.webp`]

const FACEBOOK_URL = SOCIALS.find(s => s.name === 'Facebook').href
const DISCORD_URL = 'https://discord.gg/FmrBkf4'
const TOP_COUNT = VENUES[0].count

const WRAP = 'max-w-6xl mx-auto px-5 lg:px-8 py-14 md:py-20'
const H2 = 'font-display font-black text-4xl md:text-5xl leading-none'

const STATS = [
  { value: GAMES.length, label: 'games' },
  { value: VENUES.length, label: 'battle zones' },
  { value: '300+', label: 'people joined us' },
  { value: '1,200+', label: 'sign-ups and check-ins' },
]

const ctaClass =
  'inline-flex items-center min-h-11 px-5 rounded-lg border-2 border-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-red'

function Hero() {
  return (
    <header className="bg-ink2 text-white grid md:grid-cols-2 md:min-h-[600px]">
      <div className="flex flex-col justify-end px-5 lg:px-8 py-12 md:py-14 lg:pl-[max(2rem,calc((100vw_-_72rem)/2_+_2rem))]">
        <h1 className="font-display font-black leading-[0.88] text-[clamp(3.5rem,9vw,7.5rem)]">Year in foam 2026</h1>
        <p className="mt-6 text-xl leading-snug max-w-[30ch]">
          {GAMES.length} games, {VENUES.length} battle zones and more than 300 of us.
        </p>
      </div>
      <figure className="relative h-72 md:h-auto">
        <img
          src={photo('0809')}
          alt="Players gathered around a Singapore flag, holding foam blasters"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <figcaption className="absolute right-0 bottom-0 bg-ink2/80 text-white text-[13px] px-2.5 py-1">
          OP: 61, Harmony Park, 9 August
        </figcaption>
      </figure>
    </header>
  )
}

function Numbers() {
  return (
    <section aria-label="The year in numbers" className="bg-red text-white">
      <div className={WRAP}>
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="font-semibold text-lg leading-tight">{label}</dt>
              <dd className="font-display font-black leading-none text-[clamp(3.5rem,8vw,6.5rem)]">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-9 pt-5 border-t-2 border-white/40 text-[17px] font-medium">
          The biggest check-in on our app was Halloween, with 50 players. And 37 regulars came to ten or more games
          between May and December.
        </p>
        <p className="mt-2 text-[15px]">
          Counted from sign-ups up to May and app check-ins from June, so the people and sign-up totals are estimates.
        </p>
      </div>
    </section>
  )
}

function Months() {
  return (
    <section className={WRAP}>
      <h2 className={H2}>There was a game every month</h2>
      <p className="text-muted mt-3 mb-8">One dart for each game. May and February were the busiest, with six apiece.</p>
      {MONTHS.map((name, i) => {
        const games = GAMES.filter(g => g.month === i + 1)
        return (
          <div
            key={name}
            className="border-t border-border py-4 grid grid-cols-[3.25rem_minmax(0,1fr)] md:grid-cols-[4rem_9.5rem_minmax(0,1fr)] gap-x-4 gap-y-1"
          >
            <h3 className="font-display font-extrabold text-[27px] leading-7">{name}</h3>
            <div role="img" aria-label={`${games.length} games`} className="flex items-center gap-[5px] h-7">
              {games.map(g => (
                <span key={g.day} className="w-[19px] h-[9px] rounded-l-sm rounded-r-md bg-[linear-gradient(90deg,#f59f00_0_72%,#e03131_72%)]" />
              ))}
            </div>
            <ul className="col-span-full md:col-span-1 md:flex md:flex-wrap md:gap-x-6 leading-7">
              {games.map(g => (
                <li key={g.day}>
                  <strong>{g.day}</strong> {g.name ? `${g.name}, ${g.venue}` : g.venue}
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </section>
  )
}

function Moments() {
  return (
    <section className="bg-ink2 text-white">
      <div className={WRAP}>
        <h2 className={H2}>The days we&apos;ll remember</h2>
        <p className="text-slate-300 mt-3 mb-8">
          Takeovers, a tournament, themed games and taking the hobby to the public.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
          {MOMENTS.map(m => (
            <article key={m.title} className={m.wide ? 'sm:col-span-2' : undefined}>
              <img src={photo(m.photo)} alt={m.alt} loading="lazy" decoding="async" className="w-full h-60 object-cover mb-3" />
              <p className="text-[#ff9c9c] font-semibold">{m.date}</p>
              <h3 className="font-display font-extrabold text-[27px] leading-none mt-1 mb-1.5">{m.title}</h3>
              <p className="text-slate-200">{m.text}</p>
              {m.credit && <p className="text-slate-300 text-sm mt-1">Photo: {m.credit}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Wall() {
  return (
    <section className={WRAP}>
      <h2 className={H2}>Look who turned up</h2>
      <p className="text-muted mt-3 mb-8">Group photos from game days, February to December.</p>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-4 md:gap-x-4 md:gap-y-5">
        {WALL.map(({ photo: stem, label, credit }) => (
          <figure key={stem}>
            <img src={photo(stem)} alt={`Group photo, ${label}`} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
            <figcaption className="pt-2 text-[15px] font-semibold leading-snug">
              {label}
              {credit && <span className="block font-normal text-muted text-sm">Photo: {credit}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Venues() {
  return (
    <section className={`${WRAP} !pt-0`}>
      <h2 className={H2}>Bukit Purmei and Radin Mas share the crown</h2>
      <p className="text-muted mt-3 mb-8">
        Hong Lim led in 2025 with nine games. This year these two hosted eight each, one more than Hong Lim.
      </p>
      <ul>
        {VENUES.map(({ name, count, lastYear }) => (
          <li key={name} className="grid md:grid-cols-[14rem_minmax(0,1fr)] md:items-center gap-x-4 gap-y-0.5 py-1.5 font-semibold">
            <span>{name}</span>
            <span className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`block h-6 md:h-7 ${count === TOP_COUNT ? 'bg-red' : 'bg-ink'}`}
                style={{ width: `${(count / TOP_COUNT) * 65}%` }}
              />
              <span className="font-display font-extrabold text-[28px] leading-none">{count}</span>
              {lastYear !== null && <span className="text-[15px] font-medium text-muted">{lastYear} in 2025</span>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Thanks() {
  return (
    <section className={`${WRAP} !pt-0 grid md:grid-cols-2 gap-8 md:gap-16`}>
      <div>
        <h2 className={H2}>Thank you</h2>
        <p className="text-muted mt-3 text-lg max-w-[52ch]">
          To everyone who set up fields, marshalled, ran our booths, lent blasters and stayed back to pack up this year:
          thank you. You gave your weekends so the rest of us could play.
        </p>
      </div>
      <dl>
        {THANKS.map(({ role, names }) => (
          <div key={role} className="border-t border-border py-3.5 grid sm:grid-cols-[11rem_minmax(0,1fr)] gap-x-4">
            <dt className="font-bold">{role}</dt>
            <dd className="text-muted">{names}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Next() {
  return (
    <section className="bg-red text-white">
      <div className={`${WRAP} flex flex-wrap items-end justify-between gap-8`}>
        <div>
          <h2 className={H2}>See you in 2027</h2>
          <p className="mt-3 text-xl">
            First game: Sunday 3 January, Bukit Purmei Hillock Park.
            <br />
            Came once this year? Come back for this one.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link to="/events" className={`${ctaClass} bg-white text-red2 hover:bg-white/90`}>See upcoming games</Link>
          {[['Telegram', TELEGRAM_URL], ['Facebook', FACEBOOK_URL], ['Discord', DISCORD_URL]].map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`${ctaClass} hover:bg-white/10`}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Review2026() {
  return (
    <>
      <Hero />
      <Numbers />
      <Months />
      <Moments />
      <Wall />
      <Venues />
      <Thanks />
      <Next />
      <p className="max-w-6xl mx-auto px-5 lg:px-8 py-6 text-muted">
        Looking for last year?{' '}
        <Link to="/2025-review" className="text-red2 font-semibold underline underline-offset-2">See the 2025 review</Link>
      </p>
    </>
  )
}
