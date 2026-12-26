/* 2026 in review: the data behind /2026-review.

   GAMES is the single source for the totals, the month list and the venue
   chart, so correcting a game here corrects all three. Sources: Facebook and
   Luma listings for January to 3 May, NerfSG Hub records after that, plus the
   Big Foam Invitational, which the Hub stores as a tournament. */

const PURMEI = 'Bukit Purmei'
const HONG_LIM = 'Hong Lim'
const RADIN_MAS = 'Radin Mas CC'
const TACTSIM = 'TactSim'
const HARMONY = 'Harmony Park'
const RED_DYNASTY = 'Red Dynasty'
const TZU_CHI = 'Tzu Chi Youth Centre'
const FUTURE_PARK = 'Sengkang Future Park'
const TAI_KENG = 'Tai Keng Gardens'
const BISHAN = 'Bishan Park'

/* [month, day, name, venue]. An empty name means the game went by its venue. */
export const GAMES = [
  [1, 3, 'Foam Alliance Victoria takeover', RED_DYNASTY],
  [1, 11, 'OP: 111', HARMONY],
  [1, 16, 'OP: CQB 1', TACTSIM],
  [1, 18, 'OP: Sunny day', 'Sunshine Park'],
  [1, 25, '', HONG_LIM],
  [2, 1, "OP: It's February", TAI_KENG],
  [2, 6, 'OP: CQB 2', TACTSIM],
  [2, 8, 'OP: Shell Kang Time', FUTURE_PARK],
  [2, 14, 'OP: Exam CA1', RED_DYNASTY],
  [2, 15, 'OP: 1PM', PURMEI],
  [2, 22, '', HONG_LIM],
  [3, 22, 'Foam Blasting', RADIN_MAS],
  [3, 28, 'Chong Pang community games', TZU_CHI],
  [4, 5, 'Medieval Redux', PURMEI],
  [4, 12, 'Foam Blasting', RADIN_MAS],
  [4, 19, 'OP: Resurrection', 'Serangoon Community Park'],
  [4, 26, '', HONG_LIM],
  [5, 3, 'Foam Blasting', RADIN_MAS],
  [5, 10, 'OP: Construction', HARMONY],
  [5, 17, 'OP: Rain rain go away', FUTURE_PARK],
  [5, 22, '', TACTSIM],
  [5, 24, '', HONG_LIM],
  [5, 31, '', PURMEI],
  [6, 7, 'OP: Summer camp', TAI_KENG],
  [6, 13, 'Chong Pang YN', TZU_CHI],
  [6, 14, '', RED_DYNASTY],
  [6, 20, 'OP: Approved', 'Sengkang Neighbourhood Park'],
  [6, 21, '', PURMEI],
  [7, 12, 'OP: Clear Day', BISHAN],
  [7, 19, '', PURMEI],
  [7, 26, '', HONG_LIM],
  [8, 2, '', RADIN_MAS],
  [8, 9, 'OP: 61', HARMONY],
  [8, 23, 'Big Foam Invitational', RADIN_MAS],
  [9, 6, '', PURMEI],
  [9, 12, '', 'Jalan Membina'],
  [9, 20, '', RADIN_MAS],
  [9, 25, 'OP: Continental 2', TACTSIM],
  [10, 3, 'OP: Construction complete', HARMONY],
  [10, 11, '', RADIN_MAS],
  [10, 25, '', HONG_LIM],
  [10, 31, 'Halloween', TZU_CHI],
  [11, 7, 'OP: Analogue', BISHAN],
  [11, 15, '', PURMEI],
  [11, 20, '', TACTSIM],
  [11, 22, '', HONG_LIM],
  [12, 6, '', RADIN_MAS],
  [12, 20, 'Christmas game', PURMEI],
].map(([month, day, name, venue]) => ({ month, day, name, venue }))

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/* Games hosted in 2025, for the venues we show a comparison on. */
const LAST_YEAR = {
  [PURMEI]: 5, [HONG_LIM]: 9, [RADIN_MAS]: 7, [TACTSIM]: 3,
  [HARMONY]: 6, [RED_DYNASTY]: 2, [TZU_CHI]: 2,
}

export const VENUES = Object.entries(
  GAMES.reduce((acc, { venue }) => ({ ...acc, [venue]: (acc[venue] || 0) + 1 }), {})
)
  .map(([name, count]) => ({ name, count, lastYear: LAST_YEAR[name] ?? null }))
  .sort((a, b) => b.count - a.count)

const FIVE9SEVEN = 'Five9Seven Photos'

/* photo = file stem in src/assets/review2026 */
export const MOMENTS = [
  { date: '3 January', title: 'Foam Alliance Victoria takes over', photo: '0103',
    text: 'Visiting hosts opened our year with a takeover game at Red Dynasty.',
    alt: 'Two players taking cover behind a blue bunker on a grass field' },
  { date: '15 February and 19 April', title: 'The canon events', photo: '0215',
    text: 'OP: 1PM and OP: Resurrection carried on our own storyline.',
    alt: 'Group photo on the steps at Bukit Purmei' },
  { date: '5 April', title: 'Medieval Redux', photo: '0405k',
    text: 'A themed day with its own rule set at Bukit Purmei.',
    alt: 'A player in chainmail and plate armour having a helmet lowered onto their head' },
  { date: '27 and 28 June', title: 'Hobbies Fair 2026', photo: '0627',
    text: 'Our crew ran the NerfSG booth again.',
    alt: 'Visitors gathered around the NerfSG booth' },
  { date: '5 and 6 July', title: 'Youth Day at *SCAPE', photo: '0705',
    text: 'We set up tents and targets in the *SCAPE carpark and brought foam to the public.',
    alt: 'A crew member giving a briefing in a carpark set up as an arena' },
  { date: '15 August', title: '17th anniversary', photo: '0815',
    text: 'Seventeen years of the hobby, celebrated with a chalet BBQ, 2Foam, a quiz and a lucky draw.',
    alt: 'Members relaxing together in the chalet lounge' },
  { date: '23 August', title: 'Big Foam Invitational', photo: '0823', credit: FIVE9SEVEN,
    text: 'Hosted by IFB at Radin Mas CC. Sixteen teams battled it out, and Armored Core took the title.',
    alt: 'Teams waiting by the stage between matches' },
  { date: '25 September', title: 'OP: Continental 2', photo: '0925',
    text: 'A John Wick-themed night at TactSim, with its own special rules.',
    alt: 'Players in dark suits in an indoor arena' },
  { date: '31 October', title: 'Halloween with Chong Pang YN', photo: '1031', wide: true,
    text: 'Fifty players checked in, many of them in costume.',
    alt: 'A large group in Halloween costumes' },
  { date: '4 to 6 December', title: 'Singapore Comic Con 2026', photo: '1205',
    text: 'We ran a foam blasting booth with a target range at Sands Expo.',
    alt: 'Visitors trying blasters at the Comic Con booth' },
  { date: '20 December', title: 'Christmas game and dart swap', photo: '1220',
    text: 'Players brought wrapped darts and mags to trade.',
    alt: 'Players at the Christmas game holding up blasters' },
]

/* Group photos, as MMDD stems. Each one matches a row in GAMES. */
const WALL_CREDITS = { '0405': FIVE9SEVEN, '0426': FIVE9SEVEN }

export const WALL = [
  '0201', '0214', '0322', '0328', '0405', '0426', '0517', '0522',
  '0524', '0531', '0607', '0712', '0719', '0726', '0802', '0906',
  '0920', '1003', '1011', '1025', '1115', '1120', '1122', '1206',
].map(photo => {
  const month = Number(photo.slice(0, 2))
  const day = Number(photo.slice(2))
  const game = GAMES.find(g => g.month === month && g.day === day)
  return { photo, label: `${day} ${MONTHS[month - 1]}, ${game.venue}`, credit: WALL_CREDITS[photo] }
})

export const THANKS = [
  { role: 'Hosts', names: 'Piggy, Karnage, Duncan, Lyza, Bill and Skiji' },
  { role: 'Photographers', names: 'Five9Seven Photos, @klseiji.nerf.foam, @skijishoots and @yalamphotos' },
  { role: 'Community partners', names: 'Radin Mas and Chong Pang youth networks, Hong Lim CC and IFB' },
]
