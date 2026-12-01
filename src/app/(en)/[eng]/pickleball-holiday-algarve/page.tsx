import Image from "next/image";
import Link from "next/link";
import hero from "@/assets/images/algarve-carvoeiro-algar-seco.jpg";
import benagil from "@/assets/images/algarve-benagil-sea-cave.jpg";
import tavira from "@/assets/images/algarve-tavira-bridge.jpg";
import cadiz from "@/assets/images/cadiz-cathedral.jpg";
import giralda from "@/assets/images/seville-giralda.jpg";
import { Faq, type FaqItem } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { EnquirySection, Itinerary } from "@/components/sections";
import { Check, Container, SectionHeading } from "@/components/ui";
import { englishLang, spell } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, organizationId } from "@/lib/schema";
import { notFound } from "next/navigation";
import { absoluteUrl, algarveLive } from "@/lib/site";

// English only for now, like the Costa del Sol page. The programme is set but dates and
// prices aren't yet, so it's a register-your-interest page Google can index before launch.
// Photos are from Wikimedia Commons and credited on /photo-credits.
const path = "/pickleball-holiday-algarve";

export const metadata = pageMetadata({
  title: "Pickleball Holiday Algarve: Carvoeiro, Portugal & Seville",
  absoluteTitle: true,
  description:
    "Coming soon: a 5-day pickleball holiday in Carvoeiro on the Algarve, and a 9-day trip adding Seville, flamenco and Cádiz. Register your interest.",
  path,
  image: {
    url: "/og-algarve.jpg",
    alt: "Golden rock arches above a clear blue sea at Algar Seco, Carvoeiro, on the Algarve",
  },
});

const places = [
  { img: benagil, alt: "Inside the Benagil sea cave, with its domed ceiling and sandy beach", name: "Benagil sea cave", text: "Optional outing, by boat" },
  { img: tavira, alt: "The old bridge across the river in Tavira under a clear blue sky", name: "Tavira", text: "Optional outing, east along the coast" },
  { img: giralda, alt: "The Giralda tower of Seville Cathedral against a deep blue evening sky", name: "Seville", text: "Long-Haul Lob: Alcázar, cathedral & flamenco" },
  { img: cadiz, alt: "Cádiz Cathedral and palm trees under a clear blue sky", name: "Cádiz", text: "Long-Haul Lob: day trip by the Atlantic" },
];

const venueFacts = [
  ["8 courts", "Floodlit outdoor pickleball courts at the Rocha Brava Racquet Club, plus tennis"],
  ["Carvoeiro", "On the clifftop coast of the western Algarve, minutes from the beach and the sea caves"],
  ["45 min", "From Faro Airport, with direct flights from across the UK and Europe"],
  ["Local players", "An active, friendly Algarve pickleball community to play with and against"],
];

const reasons = [
  {
    title: "Sunshine most of the year",
    text: "The Algarve is one of Europe's sunniest corners, with mild winters that make it perfect for pickleball when it's cold and grey at home.",
  },
  {
    title: "Golden cliffs & sea caves",
    text: "Carvoeiro sits on the most dramatic stretch of the coast: honey-coloured cliffs, hidden coves and the famous Benagil sea cave just along the shore.",
  },
  {
    title: "Easy to reach",
    text: "Faro Airport has direct flights from most UK and European airports, and Carvoeiro is around 45 minutes away by road.",
  },
  {
    title: "Portugal at its best",
    text: "Grilled fish on the harbour, custard tarts with your coffee and some of the best-value food and wine in Western Europe.",
  },
];

const localDinkDays = [
  {
    label: "Day 1 · Friday",
    title: "Arrival & warm-up",
    text: "Fly into Faro and make your way to our quality 4★ hotel in Carvoeiro, around 45 minutes from the airport. Check in, meet the group and warm up with open play at the Rocha Brava Racquet Club in the afternoon.",
  },
  {
    label: "Day 2 · Saturday",
    title: "Coaching, then Loulé market day",
    text: "Your first 90-minute coaching session, followed by open play. In the afternoon, there's an optional group outing to Loulé, a handsome inland market town whose Moorish-style market hall and famous Saturday market are the best in the Algarve.",
  },
  {
    label: "Day 3 · Sunday",
    title: "Coaching, then the Benagil sea caves",
    text: "Coaching session number two, then match play to lock in what you've learned. In the afternoon, an optional outing along the cliffs: a boat trip into the cathedral-like Benagil sea cave and a sunset stroll on the Carvoeiro boardwalk.",
  },
  {
    label: "Day 4 · Monday",
    title: "Tournament, then Tavira",
    text: "A fun, competitive tournament with your fellow travellers and local players. Spend the afternoon by the pool, or join the optional outing east to Tavira, the prettiest town in the Algarve, with its old bridge, riverside cafés and castle views over the rooftops.",
  },
  {
    label: "Day 5 · Tuesday",
    title: "Open play & até já",
    text: "A final breakfast in the sun and optional open play before you head back to Faro Airport. Goodbyes to new friends, and see you on court again soon.",
  },
];

const longHaulLobDays = [
  {
    label: "Day 1 · Wednesday",
    title: "Bienvenidos a Sevilla",
    text: "Land in Seville and our private transfer takes you to a quality 4★ hotel in the historic centre. Settle in, then join the group for a “Bienvenidos” welcome reception and your first taste of tapas.",
  },
  {
    label: "Day 2 · Thursday",
    title: "Seville & a flamenco night",
    text: "A guided day in one of Europe's most beautiful cities: the Moorish palaces and gardens of the Real Alcázar, the vast cathedral and its Giralda tower, the orange-scented lanes of the Santa Cruz quarter and the sweeping Plaza de España. In the evening, a flamenco show in the city where flamenco was born.",
  },
  {
    label: "Day 3 · Friday",
    title: "Into Portugal, onto the court",
    text: "Our private coach takes us west across the border to the Algarve, where the clocks go back an hour. Check in to our quality 4★ hotel in Carvoeiro, meet the Local Dink group and warm up with open play at the Rocha Brava Racquet Club.",
  },
  {
    label: "Day 4 · Saturday",
    title: "Coaching, then Loulé market day",
    text: "Your first 90-minute coaching session and open play. In the afternoon, an optional outing to Loulé's Moorish-style market hall and famous Saturday market.",
  },
  {
    label: "Day 5 · Sunday",
    title: "Coaching, then the Benagil sea caves",
    text: "Coaching session number two and match play against different opponents. In the afternoon, an optional boat trip into the Benagil sea cave and a sunset stroll on the Carvoeiro boardwalk.",
  },
  {
    label: "Day 6 · Monday",
    title: "Tournament, then Tavira",
    text: "A fun, competitive tournament with your fellow travellers and local players. In the afternoon, relax by the pool or join the optional outing to Tavira's old bridge and riverside cafés.",
  },
  {
    label: "Day 7 · Tuesday",
    title: "Back to Seville",
    text: "Optional open play in the morning, then our private coach takes us back to Seville. As the heat goes out of the day, watch the sunset from the Metropol Parasol and cross the river to Triana for tapas with the locals.",
  },
  {
    label: "Day 8 · Wednesday",
    title: "Cádiz & farewell fiesta",
    text: "A day trip to Cádiz, one of the oldest cities in Western Europe, wrapped almost entirely by the Atlantic. Walk the old town with a local guide, see the golden-domed cathedral, graze the Mercado Central and watch the fishing boats at La Caleta beach. Back in Seville, we gather for the “Hasta Luego Fiesta” farewell dinner and party.",
  },
  {
    label: "Day 9 · Thursday",
    title: "Hasta luego",
    text: "Breakfast at the hotel and a short transfer to Seville Airport for your flight home. Until next time, amigos.",
  },
];

const localDinkIncluded = [
  "Small group of max 16 players",
  "4 nights in a quality 4★ hotel in Carvoeiro, with breakfast",
  "2 × 90-minute coaching sessions, grouped by level",
  "A fun tournament with local players",
  "Open play on 8 floodlit courts",
  "Optional afternoon outings to Loulé, the Benagil sea caves and Tavira, planned and organised for you",
  "Personal support from the Dink Abroad team",
];

const longHaulLobIncluded = [
  "Everything in Local Dink, plus:",
  "“Bienvenidos” welcome reception",
  "8 nights in quality 4★ hotels: 2 in Seville, 4 in Carvoeiro, then 2 more in Seville",
  "Airport transfers to and from Seville",
  "Private coach to the Algarve, back to Seville and to Cádiz",
  "Guided day in Seville: Real Alcázar, cathedral & Santa Cruz",
  "Flamenco evening in Seville",
  "Day trip to Cádiz with a local guide",
  "“Hasta Luego Fiesta” farewell dinner and party",
];

const trips = [
  {
    id: "local-dink",
    eyebrow: "Local Dink · 5 days · Friday to Tuesday",
    title: "Local Dink: a 5-day pickleball holiday on the Algarve",
    intro:
      "A long weekend for players from the UK and Europe. Fly into Faro for mornings of coaching, match play and a tournament in Carvoeiro; afternoons by the pool or out along the coast, the choice is yours.",
    days: localDinkDays,
    included: localDinkIncluded,
    image: benagil,
    imageAlt: "Inside the Benagil sea cave near Carvoeiro, with its domed ceiling open to the sky",
    bg: "",
  },
  {
    id: "long-haul-lob",
    eyebrow: "Long-Haul Lob · 9 days · Wednesday to Thursday",
    title: "Long-Haul Lob: 9 days of Seville, the Algarve & Cádiz",
    intro:
      "For players coming from further afield. Two nights in Seville with a flamenco night, four days of pickleball on the Algarve with the Local Dink group, then back to Seville for Cádiz and a farewell fiesta.",
    days: longHaulLobDays,
    included: longHaulLobIncluded,
    image: giralda,
    imageAlt: "The Giralda tower in Seville lit up against a clear evening sky",
    bg: "bg-sand",
  },
];

const faqs: FaqItem[] = [
  {
    question: "When does the Algarve pickleball holiday start?",
    answer:
      "The programme is set and we're finalising dates and prices now. Register your interest below and you'll be the first to hear, before they're published.",
  },
  {
    question: "What's the difference between Local Dink and Long-Haul Lob?",
    answer:
      "Local Dink is 5 days on the Algarve, Friday to Tuesday: coaching, a tournament and optional afternoon outings, flying in and out of Faro. Long-Haul Lob is 9 days, flying in and out of Seville: two nights in Seville with a guided day and a flamenco night, the same four days of pickleball on the Algarve with the Local Dink group, then two more nights in Seville with a day trip to Cádiz and a farewell fiesta.",
  },
  {
    question: "Where exactly will we play?",
    answer:
      "At the Rocha Brava Racquet Club in Carvoeiro, on the Algarve coast in southern Portugal. It has 8 floodlit outdoor pickleball courts and an active local pickleball community.",
  },
  {
    question: "Which airport do I fly into?",
    answer:
      "For Local Dink, Faro Airport (FAO), which has direct flights from most UK and European airports and is around 45 minutes from Carvoeiro. For Long-Haul Lob, fly into and out of Seville (SVQ); our private transfers meet you on Day 1 and take you back on Day 9.",
  },
  {
    question: "Are the afternoon outings included?",
    answer:
      "They're optional, and that's deliberate. Some players want to see Loulé, the sea caves and Tavira; others want nothing more strenuous than a sunbed by the pool. So we pick the best afternoon for each outing, so everyone who wants to go travels together, and we organise the transport. It's around €30 per person return, depending on how many are going, and you only pay if you join. The Benagil boat trip is paid on the day.",
  },
  {
    question: "Is there a time difference between Seville and the Algarve?",
    answer:
      "Yes. Portugal is one hour behind Spain, so on the Long-Haul Lob the clocks go back an hour when we cross into the Algarve and forward again on the way back to Seville. We plan the timings around it.",
  },
  {
    question: "What level do I need to be?",
    answer:
      "Every level will be welcome, from beginners to experienced 4.0+ players. As on all our retreats, coaching and match play will be grouped by level.",
  },
  {
    question: "Do I need my passport?",
    answer:
      "Yes, bring it. Spain and Portugal are both in the Schengen area, so there are usually no checks when we cross the border, but you'll need it to fly and to check in to hotels. We'll send the latest entry requirements for your nationality before you travel.",
  },
];

export default async function AlgarvePage({ params }: { params: Promise<{ eng: string }> }) {
  if (!algarveLive) notFound();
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
              name: "Pickleball Holiday Algarve & Seville | Dink Abroad",
              about: { "@id": absoluteUrl(`${path}#venue`) },
              isPartOf: { "@id": absoluteUrl("/#website") },
            },
            {
              "@type": "SportsActivityLocation",
              "@id": absoluteUrl(`${path}#venue`),
              name: "Rocha Brava Racquet Club",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Carvoeiro",
                addressRegion: "Faro",
                addressCountry: "PT",
              },
              amenityFeature: ["8 pickleball courts", "Floodlit courts", "Tennis courts"].map((name) => ({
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
              { name: "Pickleball Holiday Algarve", path },
            ]),
            faqSchema(localFaqs),
          ],
        }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden text-cream">
        <Image
          src={hero}
          alt="Golden rock arches above a clear blue sea at Algar Seco, Carvoeiro, on the Algarve"
          placeholder="blur"
          priority
          fill
          sizes="100vw"
          className="-z-10 object-cover object-right"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/25" />
        <Container className="pt-36 pb-20 sm:pb-28">
          <nav aria-label="Breadcrumb" className="text-sm text-cream/70">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span aria-current="page">Algarve &amp; Seville</span>
          </nav>
          <p className="mt-8 animate-rise text-xs font-semibold tracking-[0.3em] text-ball uppercase">
            Coming soon · Algarve, Portugal · Seville, Spain
          </p>
          <h1 className="mt-5 max-w-4xl animate-rise font-display text-5xl leading-[1.04] font-light tracking-tight text-balance [animation-delay:120ms] sm:text-6xl lg:text-7xl">
            A pickleball {s("holiday")} on the <em className="font-normal">Algarve</em>, with Seville
          </h1>
          <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-cream/85 [animation-delay:240ms]">
            Coaching, a tournament and open play with the locals on eight floodlit courts in Carvoeiro, with golden cliffs,
            sea caves and Loulé&rsquo;s market on the doorstep. Coming from further afield? Start and finish in Seville,
            with flamenco and a day in Cádiz. Dates and prices are coming soon.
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
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <SectionHeading
            eyebrow="The courts"
            title={
              <>
                Eight pickleball courts in <em className="font-normal">Carvoeiro</em>
              </>
            }
            intro={s(
              "We'll play at the Rocha Brava Racquet Club, on the clifftop coast between Carvoeiro and the Benagil sea caves, home to one of the Algarve's most welcoming pickleball communities.",
            )}
          />
          <dl className="grid gap-6 sm:grid-cols-2">
            {venueFacts.map(([k, v]) => (
              <div key={k} className="border-t border-line pt-4">
                <dt className="font-display text-3xl text-sea">{k}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-stone">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Why the Algarve */}
      <section className="bg-sand py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Why the Algarve?"
            title={s("Pickleball in Portugal, in the sun even in winter")}
            intro="Portugal's southern coast has the weather, the flights and a thriving pickleball scene. We're adding the small-group coaching, the tournament and the organisation."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div key={r.title}>
                <h3 className="font-display text-xl">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-stone">{s(r.text)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Places you'll see */}
      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Beyond the court"
            title="Sea caves, river towns and two great Spanish cities"
            intro={s(
              "Afternoons on the Algarve are yours: join an outing or stay by the pool. On the Long-Haul Lob, Seville and Cádiz bookend the trip.",
            )}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {places.map((p) => (
              <figure key={p.name} className="group">
                <div className="overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={p.img}
                    alt={p.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-4">
                  <p className="font-display text-xl">{p.name}</p>
                  <p className="text-sm text-stone">{p.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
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
              <div className="space-y-6 lg:pt-20">
                <Image
                  src={trip.image}
                  alt={trip.imageAlt}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lg"
                />
                <div className="rounded-[2rem] bg-white p-8 ring-1 ring-line">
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

      {/* Our other destinations */}
      <section className="bg-ink py-20 text-cream sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <SectionHeading
            invert
            eyebrow="Can't wait?"
            title="Our Barcelona retreats are running now"
            intro="Small-group pickleball on the Costa Daurada, an hour from Barcelona, with a beachfront 4★ hotel. And coming soon: the Costa del Sol."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["/pickleball-holiday-barcelona", "Local Dink · 5 days", "Pickleball holiday in Barcelona", "Running now, for players from the UK and Europe."],
              ["/pickleball-holiday-costa-del-sol", "Coming soon", s("Pickleball holiday on the Costa del Sol"), "Mijas near Málaga, with Gibraltar and Tangier."],
            ].map(([href, eyebrow, title, text]) => (
              <Link
                key={href}
                href={href}
                className="group rounded-3xl bg-cream/10 p-7 ring-1 ring-cream/15 transition hover:bg-cream/15"
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-ball uppercase">{eyebrow}</p>
                <p className="mt-3 font-display text-2xl">{title}</p>
                <p className="mt-2 text-sm text-cream/70">{text}</p>
                <span className="mt-5 inline-block text-sm font-semibold group-hover:text-ball">Explore the trip →</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section id="faq" className="scroll-mt-10 py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="Good to know" title={s("Algarve pickleball holiday FAQs")} />
          <Faq items={localFaqs} />
        </Container>
      </section>

      <EnquirySection
        lang={lang}
        title="Be the first to hear about Algarve dates"
        intro={s(
          "Register your interest with no commitment. We'll send you the programme, dates and prices personally as soon as they're ready, before they're published.",
        )}
        defaultDestination="Algarve"
      />
    </>
  );
}
