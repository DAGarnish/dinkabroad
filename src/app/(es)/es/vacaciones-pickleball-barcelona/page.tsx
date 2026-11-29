import Image from "next/image";
import courts from "@/assets/images/pickleball-club-coma-ruga-aerial.jpg";
import sitges from "@/assets/images/sitges.jpg";
import { Faq, type FaqItem } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import {
  ComaRugaSection,
  EnquirySection,
  HotelSection,
  Itinerary,
  PageHero,
  PricingSection,
} from "@/components/sections";
import { ExternalLink, TownLink } from "@/components/TownLink";
import { Container, SectionHeading } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { localDinkEs } from "@/lib/retreats";
import { breadcrumbSchema, faqSchema, hotelSchema, tripSchema } from "@/lib/schema";
import { hotel } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Vacaciones pickleball cerca de Barcelona: 5 días desde 999 €",
  absoluteTitle: true,
  description:
    "Campus de pickleball de 5 días cerca de Barcelona: entrenamientos, torneo, hotel 4★ en primera línea y excursiones a Sitges y Tarragona. Desde 999 €.",
  path: localDinkEs.href,
  siteLang: "es",
});

const reasons = [
  {
    title: "Entrenadores titulados",
    text: "Dos sesiones de 90 minutos con entrenadores titulados, por niveles, para que cada jugador se supere con el apoyo adecuado.",
  },
  {
    title: "Un torneo amistoso",
    text: "Un torneo divertido pero competido contra tus compañeros de viaje y jugadores catalanes. Presumir después está garantizado.",
  },
  {
    title: "Hotel 4★ de lujo en primera línea",
    text: (
      <>
        Cuatro noches en el <ExternalLink href={hotel.url}>Estival Maramar</ExternalLink>
        , de la gama más alta de los 4 estrellas y en plena playa de Coma-ruga, con desayuno diario, piscina infinita y spa.
      </>
    ),
  },
  {
    title: "Mañanas en la pista",
    text: "Los entrenamientos y el torneo son siempre por la mañana, así que las tardes quedan libres para explorar la costa o relajarte en la playa o en la piscina infinita.",
  },
  {
    title: "Grupo reducido, máx. 16",
    text: "Atención personal de los entrenadores y muchos compañeros de juego nuevos. Perfecto si vienes solo.",
  },
  {
    title: "Tardes a tu aire",
    text: (
      <>
        <TownLink town="sitges" lang="es">Sitges</TownLink>,{" "}
        <TownLink town="tarragona" lang="es">Tarragona</TownLink> y{" "}
        <TownLink town="reus" lang="es">Reus</TownLink> están muy cerca. Elegimos una tarde para cada salida, para que todos los que se apunten vayan juntos, y organizamos el transporte (unos 30 € por persona ida y vuelta). ¿Prefieres quedarte en la piscina? Adelante: solo pagas las salidas a las que te apuntas.
      </>
    ),
  },
];

const days = [
  {
    label: "Día 1 · Viernes",
    title: "Llegada y calentamiento",
    text: "Llega a Coma-ruga, a una hora de Barcelona en tren por la costa. Te instalas, te das un baño en la piscina infinita y conoces al grupo, con juego libre en las pistas por la tarde para calentar.",
  },
  {
    label: "Día 2 · Sábado",
    title: "Entrenamiento y juego libre",
    text: "Tu primera sesión de entrenamiento de 90 minutos, seguida de juego libre. La tarde es tuya: quédate en la playa o únete al grupo en la salida opcional a Sitges.",
  },
  {
    label: "Día 3 · Domingo",
    title: "A la práctica",
    text: "Segunda sesión de entrenamiento y después muchos partidos contra rivales distintos para afianzar lo aprendido. Por la tarde, salida opcional en grupo a la Tarragona romana.",
  },
  {
    label: "Día 4 · Lunes",
    title: "Día de torneo",
    text: "Pon a prueba lo aprendido en un torneo divertido y competido con tus compañeros de viaje y jugadores locales. Pasa la última tarde en la salida opcional a Reus, o en la playa.",
  },
  {
    label: "Día 5 · Martes",
    title: "Juego libre y hasta pronto",
    text: "Último desayuno frente al mar y juego libre opcional antes de volver a casa. Despedida de tus nuevos amigos, y nos vemos pronto en la pista.",
  },
];

const included = [
  "4 noches en el Estival Maramar 4★, en primera línea (habitación twin o individual)",
  "Desayuno diario",
  "2 sesiones de entrenamiento de 90 minutos con entrenadores titulados",
  "1 torneo amistoso con compañeros de viaje y jugadores locales",
  "Juego libre en las pistas",
  "Grupo reducido de máximo 16 jugadores",
  "Salidas de tarde opcionales a Sitges, Tarragona y Reus, planificadas y organizadas por nosotros",
  "Atención personal del equipo de Dink Abroad",
];

const faqs: FaqItem[] = [
  {
    question: "¿Para qué nivel son estas vacaciones de pickleball?",
    answer:
      "Para todos los niveles, desde quien acaba de coger una pala hasta jugadores de 4.0 o más. Los entrenamientos y los partidos se organizan por niveles para que cada uno tenga el reto adecuado.",
  },
  {
    question: "¿Puedo venir solo?",
    answer:
      "Sí, y mucha gente lo hace. El grupo tiene un máximo de 16 jugadores, así que harás amigos enseguida dentro y fuera de la pista. ¿Prefieres habitación propia? La habitación individual cuesta 1399 € por persona.",
  },
  {
    question: "¿Están incluidos los vuelos?",
    answer:
      "Los vuelos no están incluidos, así que puedes venir desde donde mejor te venga. Llega a Barcelona el viernes y vuelve el martes. Los traslados al aeropuerto no están incluidos, pero a Coma-ruga se llega fácilmente en tren por la costa y te ayudamos a planificar el trayecto.",
  },
  {
    question: "¿Qué incluye y qué no?",
    answer:
      "Incluye: 4 noches de alojamiento en habitación twin o individual, desayuno diario, 2 sesiones de entrenamiento, un torneo, juego libre y salidas de tarde opcionales organizadas por nosotros. No incluye: vuelos, traslados al aeropuerto, transporte en las salidas opcionales (unos 30 € por persona ida y vuelta), entradas, comidas, cenas, bebidas ni seguro de viaje.",
  },
  {
    question: "¿Las salidas de la tarde están incluidas?",
    answer:
      "Son opcionales, y es a propósito. Hay jugadores que quieren conocer Sitges, Tarragona y Reus, y otros que no quieren hacer nada más cansado que tumbarse junto a la piscina. Por eso elegimos la mejor tarde para cada salida, para que todos los que quieran ir viajen juntos, y organizamos el transporte. Cuesta unos 30 € por persona ida y vuelta, según cuántos se apunten, y solo pagas si vas. Así nadie paga por una excursión que prefiere saltarse. Las entradas y la comida se pagan allí.",
  },
  {
    question: "¿Cómo y cuándo se paga?",
    answer:
      "Cuando hayas pedido la información y decidas apuntarte, un depósito te reserva la plaza y el resto se paga antes de la salida. Te enviaremos las condiciones de reserva completas junto con la información.",
  },
  {
    question: "¿Tengo que traer mi propia pala?",
    answer:
      "Trae tu pala si tienes una que te encanta. Si no, avísanos cuando nos escribas y te ayudamos a conseguir una.",
  },
];

export default function VacacionesPickleballPage() {
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            tripSchema(localDinkEs, {
              description:
                "Vacaciones de pickleball de 5 días en la costa de Barcelona con entrenamientos por la mañana, un torneo y hotel 4 estrellas en primera línea con desayuno.",
              touristType: "Jugadores de pickleball de España y Europa",
              itinerary: days.map((d) => ({ name: `${d.label}: ${d.title}`, description: d.text })),
            }),
            hotelSchema,
            breadcrumbSchema([
              { name: "Inicio", path: "/es" },
              { name: "Local Dink: vacaciones de pickleball en Barcelona", path: localDinkEs.href },
            ]),
            faqSchema(faqs),
          ],
        }}
      />

      <PageHero
        retreat={localDinkEs}
        lang="es"
        eyebrow="Local Dink · vacaciones de pickleball · Barcelona"
        title={
          <>
            5 días de pickleball, sol y <em className="font-normal">mar</em> junto a Barcelona
          </>
        }
        intro="La escapada de pickleball definitiva para jugadores de España y Europa. De viernes a martes en la Costa Daurada: entrenadores titulados, un torneo con los locales y un hotel 4★ en primera línea. Tú solo tienes que jugar."
        facts={["Máx. 16 participantes", "Hotel 4★ de lujo en primera línea", "Entrenadores titulados", "Mañanas en la pista"]}
      />

      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="¿Por qué este retiro de pickleball?"
            title="Todo resuelto. Tú solo juega."
            intro="Un viaje de pickleball a la costa de Barcelona que se vive como un fin de semana de club, pero con más sol. Esto es lo que hace especial a Local Dink."
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <div key={r.title} className="bg-cream p-8">
                <span className="font-display text-sm text-terracotta">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-stone">{r.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading
              eyebrow="El programa"
              title="De viernes a martes, en su justa medida"
              intro="Mañanas de entrenamientos, partidos y un torneo. Tardes de descanso de verdad junto al Mediterráneo."
            />
            <div className="mt-12 pl-4">
              <Itinerary days={days} />
            </div>
          </div>
          <div className="space-y-6 lg:pt-20">
            <Image
              src={courts}
              alt="Vista aérea de nuestras cuatro pistas de pickleball en Coma-ruga, con el club, la piscina y la playa mediterránea al fondo"
              title="Nuestro club de pickleball en Coma-ruga desde el aire"
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lg"
            />
            <Image
              src={sitges}
              alt="La playa y el casco antiguo de Sitges, a poca distancia por la costa"
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lg"
            />
            <p className="text-sm text-stone">
              Salidas de tarde opcionales: <TownLink town="sitges" lang="es">Sitges</TownLink>,{" "}
              <TownLink town="tarragona" lang="es">Tarragona</TownLink> y{" "}
              <TownLink town="reus" lang="es">Reus</TownLink> están muy cerca. Nosotros elegimos la tarde y organizamos el transporte; tú decides en el momento.
            </p>
          </div>
        </Container>
      </section>

      <PricingSection
        retreat={localDinkEs}
        lang="es"
        included={included}
        notIncluded="vuelos, traslados al aeropuerto, transporte en las salidas de tarde opcionales (unos 30 € por persona ida y vuelta), comidas, cenas, bebidas y seguro de viaje."
        terms={[
          "Todos los precios están en euros (EUR). Los importes en libras y dólares son aproximados, al tipo de cambio más reciente.",
          "Máximo 16 jugadores por retiro.",
        ]}
      />

      <ComaRugaSection lang="es" />
      <HotelSection lang="es" />

      <section id="faq" className="scroll-mt-10 py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="Conviene saber" title="Preguntas frecuentes sobre las vacaciones de pickleball" />
          <Faq items={faqs} />
        </Container>
      </section>

      <EnquirySection
        lang="es"
        title="¿Listo para tus vacaciones de pickleball en Barcelona?"
        intro="Pide toda la información sin compromiso: programa, fechas, precios y disponibilidad. Te responderemos personalmente en menos de 24 horas."
        defaultRetreat="Local Dink"
        defaultPhoneCode="+34"
      />
    </>
  );
}
