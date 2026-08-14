"use client";

import { useEffect, useState } from "react";
import PageTracker from "../components/PageTracker";
import { supabase } from "../lib/supabase";

type Lang = "lt" | "en";

function settingLines(value?: string) {
  return value
    ?.replace(/\\r\\n/g, "\n")
    .replace(/\\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function settingText(value?: string) {
  return settingLines(value)?.join(" ");
}

const copy = {
  lt: {
    nav: ["Veiklos", "Projektai", "Straipsniai", "Apie mus"],
    kicker: "SPORTAS · AUGIMAS · BENDRUOMENĖ",
    hero: ["Auginame talentą.", "Stipriname žmogų."],
    intro: "Kuriame sporto patirtis, kuriose vaikai ir jaunimas mokosi ne tik žaisti krepšinį, bet ir pasitikėti savimi, bendradarbiauti bei siekti savo tikslų.",
    start: "Atrasti veiklas", partner: "Tapti partneriu", since: "KAUNAS · NUO 2024",
    mission: "Mūsų aikštelėje svarbus kiekvienas.",
    missionText: "„Mažieji talentai“ vienija trenerius, vaikus, tėvus ir partnerius, kurie tiki sporto galia. Mums svarbus kiekvieno vaiko progresas, saugi aplinka ir bendruomenė, į kurią norisi sugrįžti.",
    values: [["Treniruotės", "Reguliarios krepšinio treniruotės skirtingo amžiaus ir pasirengimo vaikams Kaune."], ["Stovyklos", "Aktyvios dienos, technikos tobulinimas, naujos draugystės ir vertingos patirtys."], ["Renginiai", "Varžybos, 1 prieš 1, 3 prieš 3 ir 5 prieš 5 žaidimai bei smagūs sportiniai iššūkiai."]],
    projectLabel: "ERASMUS+ KA210 · 2025",
    projectTitle: "Sporto kelias kiekvienam.",
    projectText: "Sport4All kuria lygias galimybes klausos negalią turintiems jaunuoliams atpažinti savo sportinius talentus ir aktyviai dalyvauti bendruomenėje.",
    outcomes: ["Talentų atpažinimo kortelės", "Atviras praktinis įrankių rinkinys", "Komunikacijos ir saugaus sporto mokymai", "Rekomendacijos įtraukiam sportui"],
    team: "Žmonės už kiekvienos pergalės.",
    contact: "Kurkime daugiau galimybių judėti.",
    contactText: "Ieškote treniruočių, stovyklos ar patikimo Erasmus+ partnerio? Parašykite — atsakysime asmeniškai.",
  },
  en: {
    nav: ["Activities", "Projects", "Articles", "About us"],
    kicker: "SPORT · GROWTH · COMMUNITY",
    hero: ["Growing talent.", "Strengthening people."],
    intro: "We help children and young people discover the joy of movement, build confidence and grow as a team — on and beyond the court.",
    start: "Explore activities", partner: "Become a partner", since: "KAUNAS · SINCE 2024",
    mission: "Everyone matters on our court.",
    missionText: "Little Talents is a sports community that helps young people discover their strengths through basketball, camps and meaningful shared experiences.",
    values: [["Move", "Daily basketball training in Kaunas and surrounding districts."], ["Grow", "Camps, competitions and challenges that build discipline and resilience."], ["Belong", "A safe community where support matters more than the score."]],
    projectLabel: "ERASMUS+ KA210 · 2025",
    projectTitle: "A sporting pathway for everyone.",
    projectText: "Sport4All creates equal opportunities for hearing-impaired youth to identify their sporting talents and participate actively in community life.",
    outcomes: ["Sport Talent Cards", "Open practical toolkit", "Inclusive communication and safe sport training", "Recommendations for inclusive sport"],
    team: "People behind every win.",
    contact: "Let’s create more ways to move.",
    contactText: "Looking for training, a camp or a reliable Erasmus+ partner? Write to us — we’ll respond personally.",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("lt");
  const [settings, setSettings] = useState<Record<string, string>>({});
  useEffect(() => {
    const saved = localStorage.getItem("little-talents-language");
    if (saved === "en") setLang("en");
    void supabase.from("site_settings").select("*").single().then(({ data }) => setSettings((data || {}) as Record<string, string>));
  }, []);
  const t = copy[lang];
  const customHeroLines = settingLines(settings[`hero_title_${lang}`]);
  const toggle = () => { const n = lang === "lt" ? "en" : "lt"; setLang(n); localStorage.setItem("little-talents-language", n); document.documentElement.lang = n; };
  return <main className="lt-site">
    <PageTracker path="/" />
    <header className="lt-nav">
      <a className="lt-logo" href="#top"><b>MT</b><span>MAŽIEJI<br/>TALENTAI</span></a>
      <nav>{t.nav.map((x,i)=><a key={x} href={["/veiklos","/projektai","/straipsniai","/apie-mus"][i]}>{x}</a>)}</nav>
      <button onClick={toggle}>{lang.toUpperCase()} ↔</button>
    </header>
    <section className="lt-hero" id="top">
      <div className="lt-hero-copy"><small>{t.kicker}</small><h1>{customHeroLines?.length ? customHeroLines.map((line, index) => <span key={line}>{index > 0 && <br/>}{index === 0 ? line : <em>{line}</em>}</span>) : <>{t.hero[0]}<br/><em>{t.hero[1]}</em></>}</h1><p>{settingText(settings[`hero_text_${lang}`]) || t.intro}</p><div><a className="lt-btn orange" href="#veiklos">{t.start} →</a><a className="lt-btn ghost" href="/kontaktai">{t.partner}</a></div></div>
      <div className="lt-hero-photo"><img src={settings.hero_image_url || "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1600&q=90"} alt="Jaunieji krepšininkai sporto salėje"/><span>{t.since}</span></div>
      <div className="lt-score"><b>01</b><span>TALENTAS</span><i>+</i><b>01</b><span>KOMANDA</span></div>
    </section>
    <section className="lt-mission"><span>01 / KAS MES</span><h2>{t.mission}</h2><p>{t.missionText}</p><a href="/apie-mus">{lang === "lt" ? "Susipažinti su mumis" : "Meet our team"} →</a></section>
    <section className="lt-values" id="veiklos">{t.values.map(([title,text],i)=><article key={title}><span>0{i+1}</span><div className="lt-ball">●</div><h3>{title}</h3><p>{text}</p></article>)}</section>
    <div className="lt-activities-link"><a className="lt-btn ghost" href="/veiklos">{lang === "lt" ? "Visos mūsų veiklos" : "All our activities"} →</a></div>
    <section className="lt-project" id="sport4all"><div className="lt-project-photo"><img src="https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1400&q=85" alt="Krepšinio treniruotė"/></div><div><small>{t.projectLabel}</small><h2>{t.projectTitle}</h2><p>{t.projectText}</p><ul>{t.outcomes.map(x=><li key={x}>↗ {x}</li>)}</ul><a className="lt-btn orange" href="/projektai">{lang === "lt" ? "Visi projektai" : "All projects"} →</a></div></section>
    <section className="lt-team"><span>03 / KOMANDA</span><h2>{t.team}</h2><div><article><b>ŠM</b><h3>Šarūnas Mickus</h3><p>{lang === "lt" ? "Įkūrėjas, vadovas ir krepšinio treneris" : "Founder, director and basketball coach"}</p></article><article><b>AM</b><h3>Aurimas Mickus</h3><p>{lang === "lt" ? "Projektų vadovas ir vizualinės komunikacijos specialistas" : "Project manager and visual communication specialist"}</p></article></div></section>
    <section className="lt-cta"><small>PRISIJUNK PRIE KOMANDOS</small><h2>{t.contact}</h2><p>{t.contactText}</p><a className="lt-btn light" href="/kontaktai">{lang === "lt" ? "Susisiekti" : "Get in touch"} →</a></section>
    <footer><a className="lt-logo" href="#top"><b>MT</b><span>MAŽIEJI<br/>TALENTAI</span></a><div><a href="mailto:talentaimazieji@gmail.com">talentaimazieji@gmail.com</a><span>+370 670 41158</span><span>Baltijos g. 11-70, Kaunas</span></div><div><a href="/veiklos">Veiklos</a><a href="/projektai">Projektai</a><a href="/straipsniai">Straipsniai</a><a href="/admin">Administravimas</a><a href="/privatumas">Privatumas</a></div><small>© 2026 MAŽIEJI TALENTAI · OID E10392379</small></footer>
  </main>;
}
