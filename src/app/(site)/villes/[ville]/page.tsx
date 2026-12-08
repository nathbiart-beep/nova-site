import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brusselsOffset, getArticles, getEvents, offerLd } from "@/lib/content";
import { SITE_URL, site, villeList, villes, type VilleSlug } from "@/lib/site";
import { ArticleCard, EmptyAgenda, EventRow } from "@/components/cards";
import { Breadcrumbs, JsonLd, PageHero } from "@/components/layout-parts";
import { currentWeek, currentWeekend, inRange, longDay, longRange, shortRange } from "@/lib/week";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return villeList.map((v) => ({ ville: v.slug }));
}

type Props = { params: Promise<{ ville: string }> };

const TITLES: Record<VilleSlug, (r: string) => string> = {
  bruxelles: (r) => `Soirées étudiantes Bruxelles cette semaine (${r}) : TD et cercles`,
  namur: (r) => `Soirées à Namur cette semaine (${r}) : soirées étudiantes`,
  "louvain-la-neuve": (r) => `Soirées LLN cette semaine (${r}) : Louvain-la-Neuve`,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ville } = await params;
  const v = villes[ville as VilleSlug];
  if (!v) return {};
  const w = currentWeek();
  const week = (await getEvents({ upcomingOnly: true, ville: v.slug })).filter((e) => inRange(e.entry.date, w.start, w.end, e.entry.dateFin));
  const title = TITLES[v.slug](shortRange(w.start, w.end));
  const names = week.slice(0, 3).map((e) => e.entry.title).join(", ");
  const description = week.length
    ? `${week.length} soirée${week.length > 1 ? "s" : ""} étudiante${week.length > 1 ? "s" : ""} à ${v.name} ${longRange(w.start, w.end)} : ${names}${week.length > 3 ? "…" : "."} L'agenda des TD, cercles et soirées, mis à jour chaque semaine.`
    : v.metaDescription;
  return {
    title: { absolute: `${title} · NOVA` },
    description,
    alternates: { canonical: `/villes/${v.slug}` },
    openGraph: { title, description },
  };
}

export default async function VillePage({ params }: Props) {
  const { ville } = await params;
  const v = villes[ville as VilleSlug];
  if (!v) notFound();
  const [events, articles] = await Promise.all([
    getEvents({ upcomingOnly: true, ville: v.slug }),
    getArticles(),
  ]);
  const related = articles.filter((a) => a.entry.ville === v.slug || a.entry.ville === "toutes").slice(0, 3);
  const w = currentWeek();
  const we = currentWeekend();
  const tonight = events.filter((e) => inRange(e.entry.date, w.today, w.today, e.entry.dateFin));
  const weekend = events.filter((e) => inRange(e.entry.date, we.start, we.end, e.entry.dateFin));
  const thisWeek = events.filter((e) => inRange(e.entry.date, w.start, w.end, e.entry.dateFin));
  // Lieux et organisateurs les plus actifs (tout l'historique de l'agenda)
  const all = await getEvents({ ville: v.slug });
  const count = (key: "lieu" | "organisateur") => {
    const m = new Map<string, { name: string; n: number; adresse?: string | null }>();
    for (const e of all) {
      const raw = (e.entry[key] ?? "").trim();
      if (!raw) continue;
      const k = raw.toLowerCase();
      const cur = m.get(k) ?? { name: raw, n: 0, adresse: key === "lieu" ? e.entry.adresse : undefined };
      cur.n++;
      m.set(k, cur);
    }
    return [...m.values()].sort((a, b) => b.n - a.n);
  };
  const lieux = count("lieu").slice(0, 8);
  const orgas = count("organisateur").slice(0, 12);
  const short = v.slug === "louvain-la-neuve" ? "LLN" : v.name;

  return (
    <>
      <PageHero eyebrow={`Soirées · ${v.name}`} title={v.title} intro={v.intro} />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ name: "Agenda", href: "/agenda" }, { name: v.name }]} />
          <p className="muted small">
            Mis à jour le {longDay(w.today)} ·{" "}
            {thisWeek.length
              ? `${thisWeek.length} soirée${thisWeek.length > 1 ? "s" : ""} étudiante${thisWeek.length > 1 ? "s" : ""} à ${v.name} cette semaine (${longRange(w.start, w.end)})`
              : `pas encore de soirée annoncée à ${v.name} cette semaine`}
          </p>
          {tonight.length > 0 && (
            <>
              <h2 id="ce-soir">Ce soir à {short}</h2>
              <div className="event-list">
                {tonight.map((e) => (
                  <EventRow key={e.slug} e={e} />
                ))}
              </div>
            </>
          )}
          <h2 id="cette-semaine">Les soirées à {v.name} ({v.short}) cette semaine et les suivantes</h2>
          {events.length ? (
            <div className="event-list">
              {events.map((e) => (
                <EventRow key={e.slug} e={e} />
              ))}
            </div>
          ) : (
            <EmptyAgenda ville={v.name} />
          )}
          <h2 id="ce-week-end">Ce week-end à {short}</h2>
          {weekend.length ? (
            <div className="event-list">
              {weekend.map((e) => (
                <EventRow key={e.slug} e={e} />
              ))}
            </div>
          ) : (
            <p>
              Pas de soirée étudiante annoncée à {v.name} ce week-end ({longRange(we.start, we.end)}). C&apos;est normal : la plupart des soirées étudiantes ont lieu du lundi au jeudi. Les soirées de la semaine prochaine
              apparaissent ici dès qu&apos;elles sont annoncées.
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2>Sortir à {v.name} quand on est étudiant</h2>
          {v.guide.map((g) => (
            <div key={g.h}>
              <h3>{g.h}</h3>
              <p>{g.p}</p>
            </div>
          ))}
        </div>
      </section>

      {(lieux.length > 0 || orgas.length > 0) && (
        <section className="section section-alt">
          <div className="container grid-2">
            {lieux.length > 0 && (
              <div>
                <h2>Où ont lieu les soirées étudiantes à {v.name} ?</h2>
                <p>Les lieux qui reviennent le plus souvent dans l&apos;agenda NOVA de {v.name} :</p>
                <ul className="check-list">
                  {lieux.map((l) => (
                    <li key={l.name}>
                      <strong>{l.name}</strong>
                      {l.adresse ? ` · ${l.adresse}` : ""} ({l.n} soirée{l.n > 1 ? "s" : ""})
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {orgas.length > 0 && (
              <div>
                <h2>Les cercles et organisateurs à suivre</h2>
                <p>Ceux qui organisent le plus de soirées étudiantes à {v.name} :</p>
                <ul className="check-list">
                  {orgas.map((o) => (
                    <li key={o.name}>{o.name}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="section section-alt">
        <div className="container grid-2">
          <div>
            <h2>La vie étudiante à {v.name}</h2>
            <p>{v.lieux}</p>
            <p>
              Chaque semaine, NOVA publie une story à la une dédiée à {v.name}, avec les cercles et les organisateurs identifiés. Pour ne rien rater, suis{" "}
              <a href={site.instagram} target="_blank" rel="noopener">
                {site.instagramHandle}
              </a>
              .
            </p>
          </div>
          <div className="card">
            <h3>Campus et écoles</h3>
            <ul className="check-list">
              {v.campus.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <h2>À lire pour {v.name}</h2>
            <div className="grid-3">
              {related.map((a) => (
                <ArticleCard key={a.slug} a={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container narrow">
          <h2>Questions fréquentes sur les soirées à {v.name}</h2>
          <div className="faq">
            {v.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="muted">
            Les autres villes :{" "}
            {villeList
              .filter((o) => o.slug !== v.slug)
              .map((o, i) => (
                <span key={o.slug}>
                  {i > 0 && " · "}
                  <Link href={`/villes/${o.slug}`}>soirées étudiantes à {o.name}</Link>
                </span>
              ))}
          </p>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: v.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      {events.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `Soirées étudiantes à ${v.name}`,
            itemListElement: events.slice(0, 20).map((e, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Event",
                name: e.entry.title,
                description: e.entry.description || `Soirée étudiante à ${v.name}${e.entry.organisateur ? `, organisée par ${e.entry.organisateur}` : ""}.`,
                startDate: e.entry.date
                  ? `${e.entry.date}T${/^\d{1,2}:\d{2}$/.test(e.entry.heure) ? e.entry.heure.padStart(5, "0") : "20:00"}:00${brusselsOffset(e.entry.date)}`
                  : undefined,
                endDate: e.entry.dateFin || undefined,
                url: `${SITE_URL}/agenda/${e.slug}`,
                image: [`${SITE_URL}${e.entry.image || "/logo-nova.png"}`],
                organizer: { "@type": "Organization", name: e.entry.organisateur || "NOVA", url: e.entry.lien || `${SITE_URL}/agenda/${e.slug}` },
                performer: { "@type": "PerformingGroup", name: e.entry.organisateur || "NOVA" },
                offers: offerLd(e.entry.prix, e.entry.lien || `${SITE_URL}/agenda/${e.slug}`),
                eventStatus: "https://schema.org/EventScheduled",
                eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
                location: {
                  "@type": "Place",
                  name: e.entry.lieu || v.name,
                  address: { "@type": "PostalAddress", streetAddress: e.entry.adresse || undefined, addressLocality: v.name, addressCountry: "BE" },
                },
              },
            })),
          }}
        />
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: v.title,
          dateModified: w.today,
          inLanguage: "fr-BE",
          url: `${SITE_URL}/villes/${v.slug}`,
          about: { "@type": "City", name: v.name, geo: { "@type": "GeoCoordinates", latitude: v.geo.lat, longitude: v.geo.lng } },
        }}
      />
    </>
  );
}
