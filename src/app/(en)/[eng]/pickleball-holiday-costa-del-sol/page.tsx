import Image from "next/image";
import Link from "next/link";
import terrace from "@/assets/images/mijas-pickleball-courts-terrace.jpg";
import match from "@/assets/images/mijas-pickleball-match.jpg";
import hero from "@/assets/images/mijas-pickleball-players-sierra.jpg";
import { Faq, type FaqItem } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { EnquirySection, Itinerary } from "@/components/sections";
import { Check, Container, SectionHeading } from "@/components/ui";
import { englishLang, spell } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, organizationId } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

// English only for now. The programme is set but dates and prices aren't yet, so it's
// a register-your-interest page that Google can find and index before the trips launch.
const path = "/pickleball-holiday-costa-del-sol";

export const metadata = pageMetadata({
  title: "Pickleball Holiday Costa del Sol, Spain: Mijas near Málaga",
  absoluteTitle: true,
  description:
    "Coming soon: 5- and 9-day pickleball holidays on the Costa del Sol. Coaching in Mijas, then Marbella, Gibraltar, Tangier & Málaga. Register your interest.",
  path,
  image: {
    url: "/og-costa-del-sol.jpg",
    alt: "Pickleball players on blue courts in Mijas on the Costa del Sol, with the mountains under a clear blue sky",
  },
});

const venueFacts = [
  ["8 courts", "Dedicated pickleball courts, all floodlit, plus clay and hard tennis courts"],
  ["Since 1979", "A family-run club in the foothills of Mijas, now a home for pickleball on the coast"],
  ["Mountain views", "A shaded terrace overlooking the courts, away from the coastal wind, with the Sierra de Mijas behind"],
  ["Local players", "A friendly, established pickleball community to play with and against"],
];

const reasons = [
  {
    title: "Sunshine almost all year",
    text: "The Costa del Sol is one of Europe's sunniest coasts, with mild winters that make it perfect for pickleball when it's cold and grey at home.",
  },
  {
    title: "Easy to reach",
    text: "Málaga Airport has direct flights from across the UK and Europe, and the club is around 25 minutes away by car.",
  },
  {
    title: "Beaches & white villages",
    text: "Fuengirola's long sandy beaches are a short drive away, the white village of Mijas Pueblo sits on the hill above, and Málaga is close enough for a day out.",
  },
  {
    title: "The Dink Abroad formula",
    text: "Small groups, coaching by level, a tournament with the locals and afternoons that are yours. The same recipe as our Barcelona retreats.",
  },
];

const localDinkDays = [
  {
    label: "Day 1 · Friday",
    title: "Arrival & warm-up",
    text: "Fly into Málaga and make your way to our quality 4★ hotel near the courts, around 25 minutes from the airport. Check in, meet the group and warm up with open play in the afternoon.",
  },
  {
    label: "Day 2 · Saturday",
    title: "Coaching, then Marbella & Puerto Banús",
    text: "Your first 90-minute coaching session, followed by open play. In the afternoon, there's an optional group outing to Marbella's whitewashed old town and the Plaza de los Naranjos, then a stroll past the superyachts and designer boutiques of Puerto Banús.",
  },
  {
    label: "Day 3 · Sunday",
    title: "Coaching, then Benahavís",
    text: "Coaching session number two, then match play to lock in what you've learned. In the afternoon, an optional outing into the hills to Benahavís, a white village known as the dining capital of the Costa del Sol.",
  },
  {
    label: "Day 4 · Monday",
    title: "Tournament, then Estepona",
    text: "A fun, competitive tournament with your fellow travellers and local players. Spend the afternoon by the pool, or join the optional outing to Estepona, whose flower-filled old town and colourful murals make it one of the prettiest towns on the coast.",
  },
  {
    label: "Day 5 · Tuesday",
    title: "Open play & hasta pronto",
    text: "A final breakfast in the sun and optional open play before you head back to Málaga Airport. Goodbyes to new friends, and see you on court again soon.",
  },
];

const longHaulLobDays = [
  {
    label: "Day 1 · Friday",
    title: "Arrival & warm-up",
    text: "Private transfer from Málaga Airport to our quality 4★ hotel near the courts. Check in and warm up with open play in the afternoon, then join the group for a “Bienvenidos” welcome reception.",
  },
  {
    label: "Day 2 · Saturday",
    title: "Coaching, then Marbella & Puerto Banús",
    text: "Your first 90-minute coaching session and open play. In the afternoon, an optional outing to Marbella's old town and the glamorous marina at Puerto Banús.",
  },
  {
    label: "Day 3 · Sunday",
    title: "Coaching, then Benahavís",
    text: "Coaching session number two and match play against different opponents. In the afternoon, an optional outing to the hillside white village of Benahavís, famous for its restaurants.",
  },
  {
    label: "Day 4 · Monday",
    title: "Tournament, then Estepona",
    text: "A fun, competitive tournament with your fellow travellers and local players. In the afternoon, relax by the pool or join the optional outing to Estepona's flower-filled old town.",
  },
  {
    label: "Day 5 · Tuesday",
    title: "Gibraltar, then on to Algeciras",
    text: "Check out after breakfast and our private coach heads down the coast to Gibraltar. Ride up the Rock to meet the Barbary macaques, explore St Michael's Cave and take in the views across the Strait to Africa, then wander down Main Street. In the evening, check in to our 4★ hotel in downtown Algeciras, your base for two nights.",
  },
  {
    label: "Day 6 · Wednesday",
    title: "Day trip to Tangier, Morocco",
    text: "Cross the Strait of Gibraltar by ferry from Tarifa to Tangier, and spend the day in Africa with a local guide: the winding lanes of the medina, the Kasbah with its views back to Spain, mint tea and a Moroccan lunch. Back to Algeciras by evening.",
  },
  {
    label: "Day 7 · Thursday",
    title: "Picasso's Málaga & a flamenco evening",
    text: "Our private coach takes you and your luggage along the coast to Málaga, your base for the last two nights. In the afternoon, a guided walk with a local guide: the Moorish Alcazaba fortress and the Roman theatre beneath it, the cathedral and the Picasso Museum in the city of his birth. In the evening, a flamenco show at an intimate tablao in the old town.",
  },
  {
    label: "Day 8 · Friday",
    title: "Nerja & farewell fiesta",
    text: "A day trip east to Nerja, to stand on the Balcón de Europa above the sea and explore the vast Cave of Nerja, with a stop in the white village of Frigiliana. In the evening we gather for the “Hasta Luego Fiesta” farewell dinner and party.",
  },
  {
    label: "Day 9 · Saturday",
    title: "Hasta luego",
    text: "Breakfast at the hotel and a short transfer to Málaga Airport for your flight home. Until next time, amigos.",
  },
];

const localDinkIncluded = [
  "Small group of max 16 players",
  "4 nights in a quality 4★ hotel near the courts, with breakfast",
  "2 × 90-minute coaching sessions, grouped by level",
  "A fun tournament with local players",
  "Open play on 8 floodlit courts",
  "Optional afternoon outings to Marbella & Puerto Banús, Benahavís and Estepona, planned and organised for you",
  "Personal support from the Dink Abroad team",
];

const longHaulLobIncluded = [
  "Everything in Local Dink, plus:",
  "“Bienvenidos” welcome reception",
  "8 nights in quality 4★ hotels: 4 near the courts, 2 in Algeciras and 2 in Málaga",
  "Private coach for every transfer and day trip",
  "Day trip to Gibraltar",
  "Day trip to Tangier, Morocco, with the ferry across the Strait",
  "Guided walk in Málaga: Alcazaba, cathedral & Picasso Museum",
  "Flamenco evening in Málaga",
  "Day trip to Nerja and Frigiliana",
  "“Hasta Luego Fiesta” farewell dinner and party",
  "Airport transfers to and from Málaga",
];

const trips = [
  {
    id: "local-dink",
    eyebrow: "Local Dink · 5 days · Friday to Tuesday",
    title: "Local Dink: a 5-day pickleball holiday on the Costa del Sol",
    intro:
      "A long weekend for players from the UK and Europe. Mornings of coaching, match play and a tournament in Mijas; afternoons by the pool or out along the coast, the choice is yours.",
    days: localDinkDays,
    included: localDinkIncluded,
    bg: "",
  },
  {
    id: "long-haul-lob",
    eyebrow: "Long-Haul Lob · 9 days · Friday to Saturday",
    title: "Long-Haul Lob: 9 days of pickleball, Gibraltar, Tangier & Málaga",
    intro:
      "For players coming from further afield. Four days of pickleball by the coast, then Gibraltar, a day in Morocco, Málaga with a flamenco evening, and Nerja, with a private coach, local guides and airport transfers.",
    days: longHaulLobDays,
    included: longHaulLobIncluded,
    bg: "bg-sand",
  },
];

const faqs: FaqItem[] = [
  {
    question: "When does the Costa del Sol pickleball holiday start?",
    answer:
      "The programme is set and we're finalising dates and prices now. Register your interest below and you'll be the first to hear, before they're published.",
  },
  {
    question: "What's the difference between Local Dink and Long-Haul Lob?",
    answer:
      "Local Dink is 5 days, Friday to Tuesday: coaching, a tournament and optional afternoon outings to Marbella, Benahavís and Estepona. Long-Haul Lob is 9 days: the same pickleball, then two nights in Algeciras with day trips to Gibraltar and Tangier in Morocco, and two nights in Málaga with a flamenco evening and a day trip to Nerja, plus airport transfers and a farewell fiesta.",
  },
  {
    question: "Where exactly will we play?",
    answer:
      "At the Algarrobo Pickleball & Tennis Country Club in Mijas (Málaga), in the foothills of the Sierra de Mijas just inland from Fuengirola. It has 8 floodlit pickleball courts and a terrace overlooking them.",
  },
  {
    question: "Which airport do I fly into?",
    answer:
      "Málaga Airport (AGP), which has direct flights from most UK and European airports. The club is around 25 minutes from the airport by car.",
  },
  {
    question: "What level do I need to be?",
    answer:
      "Every level will be welcome, from beginners to experienced 4.0+ players. As on our Barcelona retreats, coaching and match play will be grouped by level.",
  },
  {
    question: "How is it different from your Barcelona retreats?",
    answer:
      "Our Barcelona retreats are on the Costa Daurada, an hour south of Barcelona, with a beachfront hotel and outings to Sitges, Tarragona and Reus. The Costa del Sol trips are in Andalusia, near Málaga, with outings to Marbella, Gibraltar, Tangier and Nerja and a milder winter, so they're a great choice for a pickleball holiday out of season.",
  },
  {
    question: "Are the afternoon outings included?",
    answer:
      "They're optional, and that's deliberate. Some players want to see Marbella, Benahavís and Estepona; others want nothing more strenuous than a sunbed by the pool. So we pick the best afternoon for each outing, so everyone who wants to go travels together, and we organise the transport. It's around €30 per person return, depending on how many are going, and you only pay if you join. That way nobody pays for a trip they'd rather skip.",
  },
  {
    question: "Do I need my passport for Gibraltar and Morocco?",
    answer:
      "Yes, for both. Gibraltar is a British Overseas Territory and Tangier is in Morocco, so bring your passport on both day trips. We'll send the latest entry requirements for your nationality before you travel.",
  },
];

export default async function CostaDelSolPage({ params }: { params: Promise<{ eng: string }> }) {
  const lang = englishLang((await params).eng);
  const s = (text: string) => spell(text, lang);
  const localFaqs = faqs.map((f) => ({ question: s(f.question), answer: s(f.answer) }));
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "WebPage",
              "@id": absoluteUrl(`${path}#webpage`),
              url: absoluteUrl(path),
              name: "Pickleball Holiday Costa del Sol | Dink Abroad",
              about: { "@id": absoluteUrl(`${path}#venue`) },
              isPartOf: { "@id": absoluteUrl("/#website") },
            },
            {
              "@type": "SportsActivityLocation",
              "@id": absoluteUrl(`${path}#venue`),
              name: "Algarrobo Pickleball & Tennis Country Club",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Urbanización Haza del Algarrobo",
                postalCode: "29650",
                addressLocality: "Mijas",
                addressRegion: "Málaga",
                addressCountry: "ES",
              },
              amenityFeature: ["8 pickleball courts", "Floodlit courts", "Tennis courts", "Terrace"].map((name) => ({
                "@type": "LocationFeatureSpecification",
                name,
                value: true,
              })),
            },
            ...trips.map((trip) => ({
              "@type": "TouristTrip",
              "@id": absoluteUrl(`${path}#${trip.id}`),
              name: trip.title,
              url: absoluteUrl(`${path}#${trip.id}`),
              description: s(trip.intro),
              provider: { "@id": organizationId },
              itinerary: {
                "@type": "ItemList",
                numberOfItems: trip.days.length,
                itemListElement: trip.days.map((d, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  item: { "@type": "TouristAttraction", name: `${d.label}: ${d.title}`, description: s(d.text) },
                })),
              },
            })),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Pickleball Holiday Costa del Sol", path },
            ]),
            faqSchema(localFaqs),
          ],
        }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden text-cream">
        <Image
          src={hero}
          alt="Four pickleball players by the net on blue courts in Mijas, with the Sierra de Mijas under a clear blue sky"
          placeholder="blur"
          priority
          fill
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/25" />
        <Container className="pt-36 pb-20 sm:pb-28">
          <nav aria-label="Breadcrumb" className="text-sm text-cream/70">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span aria-current="page">Costa del Sol</span>
          </nav>
          <p className="mt-8 animate-rise text-xs font-semibold tracking-[0.3em] text-ball uppercase">
            Coming soon · Costa del Sol · Mijas, near Málaga
          </p>
          <h1 className="mt-5 max-w-3xl animate-rise font-display text-5xl leading-[1.04] font-light tracking-tight text-balance [animation-delay:120ms] sm:text-6xl lg:text-7xl">
            A pickleball {s("holiday")} on the <em className="font-normal">Costa del Sol</em>
          </h1>
          <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-cream/85 [animation-delay:240ms]">
            Our next destination: eight floodlit pickleball courts in the sunny foothills of Mijas, with afternoons in
            Marbella, Benahavís and Estepona, and on the 9-day trip Gibraltar, Tangier, Málaga and Nerja too. Dates and prices are
            coming soon. Register your interest and you&rsquo;ll be the first to hear.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2 text-sm">
            {["5 or 9 days", "Quality 4★ hotels", "8 floodlit courts", "Max 16 players"].map((f) => (
              <li key={f} className="flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 backdrop-blur">
                <Check className="text-ball" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="#enquire"
              className="rounded-full bg-ball px-7 py-4 font-semibold text-ink transition hover:bg-white"
            >
              Register your interest
            </Link>
            <Link
              href="#programme"
              className="rounded-full border border-cream/40 px-7 py-4 font-semibold backdrop-blur transition hover:bg-cream/10"
            >
              See the programme
            </Link>
          </div>
        </Container>
      </section>

      {/* The venue */}
      <section className="py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Image
            src={terrace}
            alt="Pickleball players walking off a blue court at the club in Mijas, with the shaded terrace and mountains behind"
            title="The pickleball courts and terrace in Mijas"
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-square w-full rounded-[2rem] object-cover shadow-xl"
          />
          <div>
            <SectionHeading
              eyebrow="The courts"
              title={
                <>
                  Eight pickleball courts under the <em className="font-normal">Sierra de Mijas</em>
                </>
              }
              intro={s(
                "We'll play at the Algarrobo Pickleball & Tennis Country Club in Mijas, a family-run club that has been part of the coast since 1979 and has embraced pickleball with a thriving local scene.",
              )}
            />
            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              {venueFacts.map(([k, v]) => (
                <div key={k} className="border-t border-line pt-4">
                  <dt className="font-display text-3xl text-sea">{k}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-stone">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Why the Costa del Sol */}
      <section className="bg-sand py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Why the Costa del Sol?"
              title={s("Pickleball near Málaga, in the sun even in winter")}
              intro="Andalusia's coast has the weather, the flights and the pickleball scene. We're adding the small-group coaching, the tournament and the organisation."
            />
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {reasons.map((r) => (
                <div key={r.title}>
                  <h3 className="font-display text-xl">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-stone">{s(r.text)}</p>
                </div>
              ))}
            </div>
          </div>
          <Image
            src={match}
            alt="Players meeting at the net on a sunny morning on the pickleball courts in Mijas"
            placeholder="blur"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-xl"
          />
        </Container>
      </section>

      {/* The programme: both trips */}
      <div id="programme" className="scroll-mt-10">
        {trips.map((trip) => (
          <section key={trip.id} id={trip.id} className={`scroll-mt-10 py-24 sm:py-32 ${trip.bg}`}>
            <Container className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <SectionHeading eyebrow={trip.eyebrow} title={s(trip.title)} intro={s(trip.intro)} />
                <div className="mt-12 pl-4">
                  <Itinerary days={trip.days.map((d) => ({ ...d, title: s(d.title), text: s(d.text) }))} />
                </div>
              </div>
              <div className="lg:pt-20">
                <div className="rounded-[2rem] bg-white p-8 ring-1 ring-line lg:sticky lg:top-8">
                  <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">What&rsquo;s included</p>
                  <ul className="mt-5 space-y-3">
                    {trip.included.map((item) => (
                      <li key={item} className="flex gap-3 leading-snug">
                        <Check className="mt-0.5 shrink-0 text-sea" />
                        {s(item)}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-sm text-stone">Dates and prices coming soon.</p>
                </div>
              </div>
            </Container>
          </section>
        ))}
      </div>

      {/* Barcelona, running now */}
      <section id="barcelona" className="scroll-mt-10 bg-ink py-20 text-cream sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <SectionHeading
            invert
            eyebrow="Can't wait?"
            title="Our Barcelona retreats are running now"
            intro="Small-group pickleball on the Costa Daurada, an hour from Barcelona, with a beachfront 4★ hotel."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/pickleball-holiday-barcelona"
              className="group rounded-3xl bg-cream/10 p-7 ring-1 ring-cream/15 transition hover:bg-cream/15"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-ball uppercase">Local Dink · 5 days</p>
              <p className="mt-3 font-display text-2xl">Pickleball holiday in Barcelona</p>
              <p className="mt-2 text-sm text-cream/70">For players from the UK and Europe.</p>
              <span className="mt-5 inline-block text-sm font-semibold group-hover:text-ball">Explore the trip →</span>
            </Link>
            <Link
              href="/pickleball-vacation-barcelona"
              className="group rounded-3xl bg-cream/10 p-7 ring-1 ring-cream/15 transition hover:bg-cream/15"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-ball uppercase">Long-Haul Lob · 9 days</p>
              <p className="mt-3 font-display text-2xl">Pickleball vacation in Barcelona</p>
              <p className="mt-2 text-sm text-cream/70">For players from the USA and Canada.</p>
              <span className="mt-5 inline-block text-sm font-semibold group-hover:text-ball">Explore the trip →</span>
            </Link>
          </div>
        </Container>
      </section>

      <section id="faq" className="scroll-mt-10 py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="Good to know" title={s("Costa del Sol pickleball holiday FAQs")} />
          <Faq items={localFaqs} />
        </Container>
      </section>

      <EnquirySection
        lang={lang}
        title="Be the first to hear about Costa del Sol dates"
        intro={s(
          "Register your interest with no commitment. We'll send you the programme, dates and prices personally as soon as they're ready, before they're published.",
        )}
        defaultDestination="Costa del Sol"
      />
    </>
  );
}
