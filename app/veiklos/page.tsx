"use client";

import { useState } from "react";
import PageTracker from "../../components/PageTracker";

const activities = [
  { n: "01", title: "Krepšinio treniruotės", text: "Reguliarios treniruotės vaikams ir jaunimui Kaune bei aplinkiniuose rajonuose. Mokome krepšinio technikos, žaidimo supratimo, komandinio darbo ir atsakomybės.", meta: "REGULIARIAI · KAUNAS", image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=1200&q=85" },
  { n: "02", title: "Sporto stovyklos", text: "Stovyklose deriname intensyvias treniruotes, aktyvų laisvalaikį ir komandos veiklas. Dalyviai tobulėja aikštelėje, susiranda draugų ir mokosi savarankiškumo.", meta: "MOKINIŲ ATOSTOGŲ METU", image: "https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=1200&q=85" },
  { n: "03", title: "Varžybos ir iššūkiai", text: "Organizuojame draugiškas rungtynes, 1 prieš 1, 3 prieš 3 ir 5 prieš 5 turnyrus, taiklumo bei kamuolio valdymo konkursus. Svarbiausia — drąsa išbandyti save.", meta: "VISIEMS PASIRENGIMO LYGIAMS", image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=1200&q=85" },
  { n: "04", title: "Įtraukus sportas", text: "Kuriame veiklas, kuriose sportuoti gali skirtingų gebėjimų jaunuoliai. Sport4All projekte stipriname trenerių komunikacijos, saugaus sporto ir darbo su klausos negalią turinčiu jaunimu kompetencijas.", meta: "ERASMUS+ · SPORT4ALL", image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=85" },
  { n: "05", title: "Trenerių bendruomenė", text: "Dalinamės metodine patirtimi, vedame seminarus ir padedame būsimiems treneriams atlikti praktiką. Bendradarbiaujame su sporto mokyklomis ir akademijomis.", meta: "ŽINIŲ MAINAI", image: "https://images.unsplash.com/photo-1544919982-b61976f0ba43?auto=format&fit=crop&w=1200&q=85" },
];

export default function ActivitiesPage() {
  const [lang, setLang] = useState<"lt" | "en">("lt");
  const lt = lang === "lt";
  return <main className="activities-page">
    <PageTracker path="/veiklos" />
    <header className="content-nav"><a className="brand" href="/"><span className="brand-mark">MT</span><span className="brand-name">MAŽIEJI TALENTAI</span></a><div><a href="/">← {lt ? "Pradžia" : "Home"}</a><button onClick={() => setLang(lt ? "en" : "lt")}>{lang.toUpperCase()} ⇄</button></div></header>
    <section className="activities-hero"><small>01 / {lt ? "VEIKLOS" : "ACTIVITIES"}</small><h1>{lt ? <>Sportas, kuris<br/><em>augina žmogų.</em></> : <>Sport that<br/><em>helps people grow.</em></>}</h1><p>{lt ? "Nuo pirmojo kamuolio prisilietimo iki tarptautinių projektų — kuriame nuoseklų kelią vaikui judėti, mokytis ir jaustis komandos dalimi." : "From the first touch of a ball to international projects, we create a pathway for every child to move, learn and belong."}</p></section>
    <section className="activities-list">{activities.map((a) => <article key={a.n}><div className="activity-image"><img src={a.image} alt=""/></div><div className="activity-copy"><span>{a.n}</span><small>{a.meta}</small><h2>{a.title}</h2><p>{a.text}</p><a href="/kontaktai">{lt ? "Domina ši veikla" : "I’m interested"} →</a></div></article>)}</section>
    <section className="activities-cta"><h2>{lt ? "Atraskite savo vietą komandoje." : "Find your place on the team."}</h2><p>{lt ? "Parašykite vaiko amžių ir kuo domitės — pasiūlysime tinkamiausią veiklą." : "Tell us the child’s age and interests, and we’ll suggest the right activity."}</p><a href="/kontaktai">{lt ? "Susisiekti" : "Contact us"} →</a></section>
  </main>;
}
