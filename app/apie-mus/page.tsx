"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import PageTracker from "../../components/PageTracker";
import { PublicFooter, PublicHeader } from "../../components/PublicChrome";

const portfolio = [
  ["2025", "Sport Pathway Model for Hearing-Impaired Youth — Sport4All", "Erasmus+ KA210"],
];

export default function AboutPage() {
  const [lang, setLang] = useState<"lt" | "en">("lt");
  const [livePartners, setLivePartners] = useState<Record<string, string>[]>([]),
    [settings, setSettings] = useState<Record<string, string | number>>({});
  useEffect(() => {
    if (localStorage.getItem("little-talents-language") === "en") setLang("en");
    void Promise.all([
      supabase
        .from("partners")
        .select("*")
        .eq("is_visible", true)
        .order("sort_order"),
      supabase.from("site_settings").select("*").single(),
    ]).then(([p, s]) => {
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
      <PublicHeader lang={lang} onToggle={toggle} />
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
          <h2>{lt ? "Sportas – pradžia. Augimas – tikslas." : "Sport is the start. Growth is the goal."}</h2>
          <p>
            {lt
              ? "Kuriame veiklas, kuriose vaikai ir jaunimas gali saugiai judėti, mokytis ir atrasti savo stiprybes. Krepšinis mums yra priemonė ugdyti pasitikėjimą, atsakomybę ir gebėjimą veikti drauge."
              : "We create activities where children and young people can move, learn and discover their strengths safely. Basketball is our way to build confidence, responsibility and the ability to work together."}
          </p>
          <p>
            {lt
              ? "Treniruotes, stovyklas, renginius ir tarptautinius projektus jungiame į prasmingą patirtį, kurioje svarbus ne vien rezultatas, bet ir žmogus."
              : "We connect training, camps, events and international projects into meaningful experiences where the person matters as much as the result."}
          </p>
        </div>
      </section>
      <section className="about-principles">
        <div className="section-label">[ {lt ? "KAIP VEIKIAME" : "HOW WE WORK"} ]</div>
        <div className="principles-grid">
          {[
            ["01", lt ? "Judame" : "Move", lt ? "Reguliarus sportas padeda kurti sveikus įpročius ir atrasti judėjimo džiaugsmą." : "Regular sport helps build healthy habits and discover the joy of movement."],
            ["02", lt ? "Augame" : "Grow", lt ? "Mokomės siekti tikslo, priimti iššūkius ir pasitikėti savo jėgomis." : "We learn to pursue goals, face challenges and trust our abilities."],
            ["03", lt ? "Kuriame ryšį" : "Connect", lt ? "Stipriname bendrystę tarp vaikų, šeimų, organizacijų ir tarptautinių partnerių." : "We strengthen connections among children, families, organisations and international partners."],
          ].map(([number, title, text]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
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
      <section className="portfolio-section">
        <div>
          <div className="section-label">
            [ {lt ? "PATIRTIS" : "EXPERIENCE"} ]
          </div>
          <h2>{lt ? "Patirtis, kuri virsta veiksmais" : "Experience turned into action"}</h2>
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
      <PublicFooter lang={lang} />
    </main>
  );
}
