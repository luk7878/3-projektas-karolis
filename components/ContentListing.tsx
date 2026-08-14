"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
export default function ContentListing({
  kind,
}: {
  kind: "articles" | "projects";
}) {
  const [language, setLanguage] = useState<"lt" | "en">("lt"),
    [rows, setRows] = useState<Record<string, string>[]>([]),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    if (localStorage.getItem("little-talents-language") === "en") setLanguage("en");
    supabase
      .from(kind)
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .then(({ data }) => {
        setRows((data || []) as Record<string, string>[]);
        setLoading(false);
      });
  }, [kind]);
  const lt = language === "lt",
    project = kind === "projects",
    base = project ? "/projektai/" : "/straipsniai/",
    toggle = () => {
      const n = lt ? "en" : "lt";
      setLanguage(n);
      localStorage.setItem("little-talents-language", n);
    };
  return (
    <main className="listing-page">
      <header className="content-nav">
        <a className="brand" href="/">
          <span className="brand-mark">MT</span>
          <span className="brand-name">MAŽIEJI TALENTAI</span>
        </a>
        <div>
          <a href="/">← {lt ? "Pradžia" : "Home"}</a>
          <button onClick={toggle}>{language.toUpperCase()} ⇄</button>
        </div>
      </header>
      <section className="listing-intro">
        <div className="section-label">
          [{" "}
          {project
            ? lt
              ? "MŪSŲ PROJEKTAI"
              : "OUR PROJECTS"
            : lt
              ? "NAUJAUSIOS MINTYS"
              : "LATEST STORIES"}{" "}
          ]
        </div>
        <h1>
          {project
            ? lt
              ? "Projektai, kurie augina."
              : "Projects that help us grow."
            : lt
              ? "Straipsniai ir idėjos."
              : "Articles and ideas."}
        </h1>
        <p>
          {project
            ? lt
              ? "Sporto iniciatyvos ir tarptautinės partnerystės, kurios kuria galimybes jaunimui."
              : "Sports initiatives and international partnerships creating opportunities for youth."
            : lt
              ? "Treniruočių, stovyklų ir mūsų bendruomenės istorijos."
              : "Stories from training, camps and our community."}
        </p>
      </section>
      <section className="listing-grid">
        {loading ? (
          <p>{lt ? "Kraunama…" : "Loading…"}</p>
        ) : rows.length === 0 ? (
          <p>
            {lt ? "Kol kas paskelbtų įrašų nėra." : "No published entries yet."}
          </p>
        ) : (
          rows.map((r, i) => (
            <a className="listing-card" href={base + r.slug} key={r.id}>
              <div className="listing-image">
                {r.image_url ? (
                  <img src={r.image_url} alt="" />
                ) : (
                  <span>{String(i + 1).padStart(2, "0")}</span>
                )}
              </div>
              <div className="listing-meta">
                <span>
                  {project
                    ? r.programme || "PROJECT"
                    : lt
                      ? "STRAIPSNIS"
                      : "ARTICLE"}
                </span>
                <time>
                  {project
                    ? r.project_year
                    : new Date(r.published_at).getFullYear()}
                </time>
              </div>
              <h2>{r[`title_${language}`] || r.title_lt}</h2>
              <p>{r[`${project ? "summary" : "excerpt"}_${language}`] || ""}</p>
              <b>{lt ? "Skaityti" : "Read"} ↗</b>
            </a>
          ))
        )}
      </section>
    </main>
  );
}
