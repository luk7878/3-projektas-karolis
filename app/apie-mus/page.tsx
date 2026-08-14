"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import PageTracker from "../../components/PageTracker";

const team = [
  {
    initials: "ŠM",
    name: "Šarūnas Mickus",
    role: {
      lt: "Įkūrėjas, vadovas ir krepšinio treneris",
      en: "Founder, director and basketball coach",
    },
    text: {
      lt: "Lietuvos sporto universitete įgijo krepšinio trenerio kvalifikaciją, dirbo su Vilniaus, Kauno ir Panevėžio krepšinio mokyklomis. Organizuoja treniruotes, stovyklas, varžybas ir padeda augti jauniesiems treneriams.",
      en: "A qualified basketball coach from the Lithuanian Sports University with experience across basketball schools in Vilnius, Kaunas and Panevėžys. He leads training, camps, competitions and mentors emerging coaches.",
    },
  },
  {
    initials: "AM",
    name: "Aurimas Mickus",
    role: { lt: "Projektų vadovas", en: "Project manager" },
    text: {
      lt: "Grafikos dizaino, komunikacijos ir projektų administravimo specialistas, dėstantis Kauno kolegijos Menų ir ugdymo fakultete. Turi Erasmus+ projektų, seminarų ir bendruomeninių renginių organizavimo patirties.",
      en: "A graphic design, communication and project administration specialist who lectures at Kauno kolegija. He brings experience in Erasmus+ projects, seminars and community events.",
    },
  },
];

const portfolio = [
  ["2025", "Sport Pathway Model for Hearing-Impaired Youth — Sport4All", "Erasmus+ KA210"],
];

export default function AboutPage() {
  const [lang, setLang] = useState<"lt" | "en">("lt");
  const [liveTeam, setLiveTeam] = useState<Record<string, string>[]>([]),
    [livePartners, setLivePartners] = useState<Record<string, string>[]>([]),
    [settings, setSettings] = useState<Record<string, string | number>>({});
  useEffect(() => {
    if (localStorage.getItem("little-talents-language") === "en") setLang("en");
    void Promise.all([
      supabase
        .from("team_members")
        .select("*")
        .eq("is_visible", true)
        .order("sort_order"),
      supabase
        .from("partners")
        .select("*")
        .eq("is_visible", true)
        .order("sort_order"),
      supabase.from("site_settings").select("*").single(),
    ]).then(([t, p, s]) => {
      setLiveTeam((t.data || []) as Record<string, string>[]);
      setLivePartners((p.data || []) as Record<string, string>[]);
      setSettings(s.data || {});
    });
  }, []);
  const lt = lang === "lt";
  const toggle = () => {
    const next = lt ? "en" : "lt";
    setLang(next);
    localStorage.setItem("little-talents-language", next);
  };
  return (
    <main className="about-page">
      <PageTracker path="/apie-mus" />
      <header className="content-nav">
        <a className="brand" href="/">
          <span className="brand-mark">MT</span>
          <span className="brand-name">MAŽIEJI TALENTAI</span>
        </a>
        <div>
          <a href="/">← {lt ? "Pradžia" : "Home"}</a>
          <button onClick={toggle}>{lang.toUpperCase()} ⇄</button>
        </div>
      </header>
      <section className="about-hero">
        <div className="section-label light">
          [ {lt ? "APIE MUS" : "ABOUT US"} ]
        </div>
        <h1>
          {lt ? (
            <>
              Aktyvūs vaikai.
              <br />
              <em>Stipri bendruomenė.</em>
            </>
          ) : (
            <>
              Active children.
              <br />
              <em>A strong community.</em>
            </>
          )}
        </h1>
        <p>
          {lt
            ? "„Mažieji talentai“ Kaune kuria erdvę, kurioje sportas padeda vaikams atrasti save, draugus ir pasitikėjimą."
            : "Little Talents creates a space in Kaunas where sport helps children discover themselves, friendships and confidence."}
        </p>
      </section>
      <section className="about-manifesto">
        <span>01</span>
        <div>
          <h2>{lt ? "Kodėl egzistuojame" : "Why we exist"}</h2>
          <p>
            {lt
              ? "Skatiname vaikus ir jaunimą judėti, domėtis sportu ir kurti sveikus įpročius. Krepšinis mums yra ne tik fizinis aktyvumas, bet ir būdas ugdyti charakterį, drausmę bei pasitikėjimą."
              : "We encourage children and young people to move, enjoy sport and build healthy habits. Basketball is not only physical activity, but a way to develop character, discipline and confidence."}
          </p>
          <p>
            {lt
              ? "Kasdienės treniruotės, sporto stovyklos, varžybos ir partnerystės su sporto mokyklomis leidžia kiekvienam jaunam atletui mokytis, draugauti ir siekti savo potencialo."
              : "Daily training, sports camps, competitions and partnerships with sports schools allow every young athlete to learn, connect and pursue their potential."}
          </p>
        </div>
      </section>
      <section className="impact-page">
        <div className="section-label">
          [ {lt ? "POVEIKIS SKAIČIAIS" : "IMPACT IN NUMBERS"} ]
        </div>
        <div className="impact-big">
          <div>
            <strong>2018</strong>
            <span>{lt ? "įkurta Kaune" : "founded in Kaunas"}</span>
          </div>
          <div>
            <strong>{Number(settings.impact_projects || 7)}+</strong>
            <span>
              {lt ? "tarptautiniai projektai" : "international projects"}
            </span>
          </div>
          <div>
            <strong>{Number(settings.impact_countries || 0) || "EU"}</strong>
            <span>{lt ? "veiklos šalys" : "countries reached"}</span>
          </div>
          <div>
            <strong>{Number(settings.impact_participants || 0) || "∞"}</strong>
            <span>{lt ? "įtraukti dalyviai" : "participants engaged"}</span>
          </div>
        </div>
        <p className="impact-note">
          {lt
            ? "Rodome tik dokumentais pagrįstus organizacijos rodiklius. Augant veikloms, šią skiltį papildysime dalyvių, šalių ir mokymų rezultatais."
            : "We publish only figures supported by organisational records. As our work grows, this section will include participant, country and training outcomes."}
        </p>
      </section>
      <section className="team-section">
        <div className="team-head">
          <div className="section-label light">
            [ {lt ? "KOMANDA" : "TEAM"} ]
          </div>
          <h2>
            {lt ? (
              <>
                Žmonės, kurie
                <br />
                <em>paverčia idėjas veikla.</em>
              </>
            ) : (
              <>
                People who turn
                <br />
                <em>ideas into action.</em>
              </>
            )}
          </h2>
        </div>
        <div className="team-grid">
          {(liveTeam.length
            ? liveTeam
            : team.map((x) => ({
                name: x.name,
                role_lt: x.role.lt,
                role_en: x.role.en,
                bio_lt: x.text.lt,
                bio_en: x.text.en,
                image_url: "",
              }))
          ).map((person) => (
            <article key={person.name}>
              {person.image_url ? (
                <img
                  className="team-avatar team-photo"
                  src={person.image_url}
                  alt={person.name}
                />
              ) : (
                <div className="team-avatar">
                  {person.name
                    .split(" ")
                    .map((x) => x[0])
                    .join("")}
                </div>
              )}
              <small>{person[`role_${lang}`]}</small>
              <h3>{person.name}</h3>
              <p>{person[`bio_${lang}`]}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="portfolio-section">
        <div>
          <div className="section-label">
            [ {lt ? "PATIRTIS" : "EXPERIENCE"} ]
          </div>
          <h2>{lt ? "Projektų kelias" : "Project timeline"}</h2>
        </div>
        <div className="portfolio-list">
          {portfolio.map(([year, name, type]) => (
            <div key={name}>
              <time>{year}</time>
              <strong>{name}</strong>
              <span>{type}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="partners-section">
        <div className="section-label light">
          [ {lt ? "PROGRAMOS IR PARTNERIAI" : "PROGRAMMES & PARTNERS"} ]
        </div>
        <h2>{lt ? "Veikiame ne vieni." : "We do not work alone."}</h2>
        <div className="partner-cloud">
          {(livePartners.length
            ? livePartners.map((x) => x.name)
            : [
                "Erasmus+",
                "European Youth Foundation",
                "Lithuanian–Polish Youth Exchange Fund",
                "PLANBE PLAN IT BE IT",
                "Asociația ASTRID",
                "Associazione ABìCì",
                "KulturNetz e. V.",
              ]
          ).map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
        <p>
          {lt
            ? "Esate jaunimo organizacija, savivaldybė ar edukatorius? Kviečiame kurti projektus kartu."
            : "Are you a youth organisation, municipality or educator? Let’s build projects together."}
        </p>
        <a className="button button-light" href="/kontaktai">
          {lt ? "Siūlyti partnerystę" : "Propose a partnership"} ↗
        </a>
      </section>
    </main>
  );
}
