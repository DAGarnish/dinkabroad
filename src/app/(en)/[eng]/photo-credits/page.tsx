import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { englishLang, spell } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Credits and licenses for the photography used on Dink Abroad.",
  alternates: { canonical: "/photo-credits" },
  robots: { index: false, follow: true },
};

const credits = [
  ["Palm trees on Coma-ruga beach", "Luis Miguel Bugallo Sánchez (Lmbuga)", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Coma_Ruga._El_Vendrell._Abril_2014._-1.jpg"],
  ["Palms on Coma-ruga beach", "Luis Miguel Bugallo Sánchez (Lmbuga)", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Praia_de_Coma-ruga._El_Vendrell._Tarragona-28.jpg"],
  ["Coma-ruga bay", "Luis Miguel Bugallo Sánchez (Lmbuga)", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Praia_e_vila_de_Coma_Ruga._El_Vendrell._Tarragona-24.jpg"],
  ["Coma-ruga seafront", "Luis Miguel Bugallo Sánchez (Lmbuga)", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Coma_Ruga._El_Vendrell._Abril_2014_01.jpg"],
  ["Sitges in summer", "Mike McBey", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Sitges_in_summer_-_51602633539.jpg"],
  ["Sagrada Família", "Jopparn", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Sagrada_Fam%C3%ADlia_2010.JPG"],
  ["Tarragona amphitheatre", "Ad Meskens", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tarragona_amphitheatre_01.jpg"],
  ["Penedès vineyards", "Angela Llop", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Vinyes_de_Tardor,_Pontons,_Alt_Pened%C3%A8s_-_51621982488.jpg"],
  ["Casa Navàs, Reus", "Pitxiquin", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Casa_Nav%C3%A0s_des_de_la_Pla%C3%A7a_del_Mercadal.jpg"],
  ["Algar Seco rocks, Carvoeiro", "Jules Verne Times Two", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Algar_Seco_rocks,_Carvoeiro,_Portugal_julesvernex2-3.jpg"],
  ["Benagil sea cave", "David Ceballos", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Algar_de_Benagil,_O_Algarve_20210713_111259_(51615818880).jpg"],
  ["Old bridge, Tavira", "Marc Ryckaert", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tavira_Ponte_Romana_R01.jpg"],
  ["La Giralda, Seville", "Diliff", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:La_Giralda,_Seville,_Spain_-_Sep_2009.jpg"],
  ["Cádiz Cathedral", "Axel Cotón Gutiérrez", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Catedral_de_C%C3%A1diz_02.jpg"],
];

export default async function PhotoCredits({ params }: { params: Promise<{ eng: string }> }) {
  const lang = englishLang((await params).eng);
  return (
    <div className="bg-ink pt-28">
      <section className="bg-cream py-20">
        <Container className="max-w-3xl">
          <h1 className="font-display text-5xl tracking-tight">Photo credits</h1>
          <p className="mt-4 text-stone">
            {spell("Photography from Wikimedia Commons, used under the licences below. Images have been resized and cropped.", lang)}
          </p>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {credits.map(([title, author, licence, url]) => (
              <li key={url} className="py-4 text-sm">
                <a href={url} className="font-semibold text-sea hover:underline" rel="noopener">
                  {spell(title, lang)}
                </a>{" "}
                by {author}, {licence}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
