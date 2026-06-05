import Link from "next/link";
import { Locale, translate, type TranslationKey } from "@/lib/translations";

type DestinationTile = {
  regionKey: TranslationKey;
  destinationKey: TranslationKey;
  statusKey: TranslationKey;
  stateTagKey?: TranslationKey;
  action?: string;
  descriptionKey?: TranslationKey;
  noteKey?: TranslationKey;
  image: string;
  isLead?: boolean;
};

const destinationTiles: DestinationTile[] = [
  {
    regionKey: "destinations.region.caribbean",
    destinationKey: "destinations.destination.dominicanRepublic",
    statusKey: "destinations.status.active",
    action: "/tours?country=dominican-republic",
    descriptionKey: "destinations.description.dominicanRepublic",
    image: "/mercatrip/hero-cenote.webp",
  },
  {
    regionKey: "destinations.region.caribbean",
    destinationKey: "destinations.destination.bahamas",
    statusKey: "destinations.status.comingSoon",
    stateTagKey: "destinations.tag.audit",
    descriptionKey: "destinations.description.bahamas",
    noteKey: "destinations.note.verifying",
    image: "/mercatrip/hero-catamaran.webp",
    isLead: true
  },
  {
    regionKey: "destinations.region.northAmerica",
    destinationKey: "destinations.destination.usa",
    statusKey: "destinations.status.underReview",
    stateTagKey: "destinations.tag.underReview",
    descriptionKey: "destinations.description.usa",
    noteKey: "destinations.note.verifying",
    image: "/mercatrip/hero-transfer.webp",
    isLead: true
  },
  {
    regionKey: "destinations.region.northAmerica",
    destinationKey: "destinations.destination.mexico",
    statusKey: "destinations.status.comingSoon",
    stateTagKey: "destinations.tag.audit",
    descriptionKey: "destinations.description.mexico",
    noteKey: "destinations.note.verifying",
    image: "/mercatrip/hero-catamaran.webp",
    isLead: true
  },
  {
    regionKey: "destinations.region.europe",
    destinationKey: "destinations.destination.europe",
    statusKey: "destinations.status.expansion",
    stateTagKey: "destinations.tag.manual",
    descriptionKey: "destinations.description.europe",
    noteKey: "destinations.note.verifying",
    image: "/mercatrip/footer-travelers.webp",
    isLead: true
  },
  {
    regionKey: "destinations.region.middleEast",
    destinationKey: "destinations.destination.mideast",
    statusKey: "destinations.status.onDemand",
    stateTagKey: "destinations.tag.byInvite",
    descriptionKey: "destinations.description.mideast",
    noteKey: "destinations.note.verifying",
    image: "/mercatrip/hero-transfer.webp",
    isLead: true
  }
];

type Props = {
  locale: Locale;
};

export default function PublicDestinationsPage({ locale }: Props) {
  return (
    <div className="bg-[#eefafa] pb-16">
      <main className="mx-auto max-w-6xl px-6 py-12 space-y-10">
        <section className="relative overflow-hidden rounded-[32px] bg-brand text-white shadow-[0_28px_90px_rgba(0,61,82,0.2)]">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{ backgroundImage: "url('/mercatrip/hero-cenote.webp')" }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,43,58,0.96)_0%,rgba(0,61,82,0.78)_58%,rgba(0,61,82,0.38)_100%)]" />
          <div className="relative grid gap-8 p-7 md:p-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end">
            <div className="space-y-4">
              <p className="text-xs font-black uppercase tracking-[0.34em] text-brand-soft">{translate(locale, "destinations.label")}</p>
              <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-5xl">{translate(locale, "destinations.heading")}</h1>
              <p className="max-w-2xl text-sm font-medium leading-7 text-white/80">{translate(locale, "destinations.description")}</p>
            </div>
            <div className="rounded-[26px] border border-white/20 bg-white/10 p-5 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.28em] text-white/70">Mercatrip map</p>
              <p className="mt-4 text-5xl font-black">06</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-white/75">
                {locale === "es"
                  ? "Destinos activos y proximas aperturas bajo una sola identidad."
                  : locale === "fr"
                    ? "Destinations actives et prochaines ouvertures sous une seule identite."
                    : "Active destinations and upcoming openings under one identity."}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {destinationTiles.map((tile) => (
              <article
                key={tile.destinationKey}
                className="group relative overflow-hidden rounded-[28px] border border-[#d8eeee] bg-white shadow-lg shadow-brand/5 transition hover:-translate-y-1 hover:border-brand-soft"
              >
                <div
                  className={`relative h-52 bg-cover bg-center ${tile.isLead ? "hover:brightness-90" : ""}`}
                  style={{ backgroundImage: `url(${tile.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#003d52]/80" />
                  <p className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/20 px-3 py-1 text-xs font-black uppercase tracking-[0.3em] text-white backdrop-blur">
                    {translate(locale, tile.regionKey)}
                  </p>
                </div>
                <div className="space-y-3 px-6 py-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">{translate(locale, tile.destinationKey)}</h2>
                    <p className="text-sm text-slate-600">
                      {tile.descriptionKey ? translate(locale, tile.descriptionKey) : translate(locale, "destinations.placeholder")}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    <span>{translate(locale, tile.statusKey)}</span>
                    <span className="text-brand">
                      {tile.action ? translate(locale, "destinations.action.view") : tile.stateTagKey ? translate(locale, tile.stateTagKey) : ""}
                    </span>
                  </div>
                  {tile.noteKey && <p className="text-xs text-slate-500">{translate(locale, tile.noteKey)}</p>}
                  {tile.action ? (
                    <Link
                      href={tile.action}
                      className="inline-flex items-center justify-center rounded-full bg-brand px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-white transition hover:bg-[#087987]"
                    >
                      {translate(locale, "destinations.action.explore")}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-full border border-[#bdecef] bg-[#e8fbfb] px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-brand transition hover:border-brand-soft"
                    >
                      {translate(locale, "destinations.action.notify")}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
            {translate(locale, "destinations.longform.label")}
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">
            {translate(locale, "destinations.longform.title")}
          </h2>
          <div className="mt-3 space-y-3 text-sm text-slate-600">
            <p>{translate(locale, "destinations.longform.p1")}</p>
            <p>{translate(locale, "destinations.longform.p2")}</p>
            <p>{translate(locale, "destinations.longform.p3")}</p>
          </div>
          <ul className="mt-4 grid gap-2 text-sm text-slate-600 md:grid-cols-2">
            <li>{translate(locale, "destinations.longform.bullets.0")}</li>
            <li>{translate(locale, "destinations.longform.bullets.1")}</li>
            <li>{translate(locale, "destinations.longform.bullets.2")}</li>
            <li>{translate(locale, "destinations.longform.bullets.3")}</li>
          </ul>
          <p className="mt-4 text-sm text-slate-500">
            {translate(locale, "destinations.longform.note")}
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
          <p>{translate(locale, "destinations.footer")}</p>
        </section>
      </main>
    </div>
  );
}
