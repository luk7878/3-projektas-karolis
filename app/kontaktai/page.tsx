"use client";
import { FormEvent, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { PublicFooter, PublicHeader } from "../../components/PublicChrome";
import PageTracker from "../../components/PageTracker";
export default function ContactPage() {
  const [lang, setLang] = useState<"lt" | "en">("lt"),
    [sent, setSent] = useState(false),
    [sending, setSending] = useState(false),
    [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    topic: "general",
    message: "",
  });
  useEffect(() => {
    if (localStorage.getItem("little-talents-language") === "en") setLang("en");
  }, []);
  const lt = lang === "lt";
  async function submit(e: FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");
    const { error } = await supabase
      .from("inquiries")
      .insert({ ...form, language: lang, status: "new" });
    setSending(false);
    if (error)
      return setError(
        lt
          ? "Nepavyko išsiųsti. Bandykite dar kartą."
          : "Could not send. Please try again.",
      );
    setSent(true);
  }
  const toggle = () => {
    const n = lt ? "en" : "lt";
    setLang(n);
    localStorage.setItem("little-talents-language", n);
  };
  return (
    <main className="contact-page">
      <PageTracker path="/kontaktai" />
      <PublicHeader lang={lang} onToggle={toggle} />
      <section className="contact-layout">
        <div className="contact-intro">
          <div className="section-label">
            [ {lt ? "SUSISIEKIME" : "LET'S TALK"} ]
          </div>
          <h1>
            {lt ? (
              <>
                Pradėkime
                <br />
                <em>nuo pokalbio.</em>
              </>
            ) : (
              <>
                Let’s start
                <br />
                <em>with a conversation.</em>
              </>
            )}
          </h1>
          <p>
            {lt
              ? "Domina treniruotės, stovykla ar bendras projektas? Trumpai papasakokite, ko ieškote, ir atsakysime asmeniškai."
              : "Interested in training, a camp or a joint project? Tell us briefly what you are looking for and we will reply personally."}
          </p>
          <div className="contact-direct">
            <small>{lt ? "TIESIOGINIAI KONTAKTAI" : "DIRECT CONTACT"}</small>
            <div className="contact-channels">
              <a href="mailto:talentaimazieji@gmail.com"><span>{lt ? "EL. PAŠTAS" : "EMAIL"}</span><b>talentaimazieji@gmail.com</b><i>↗</i></a>
              <a href="tel:+37067041158"><span>{lt ? "TELEFONAS" : "PHONE"}</span><b>+370 670 41158</b><i>↗</i></a>
              <div><span>{lt ? "ADRESAS" : "ADDRESS"}</span><b>Baltijos g. 11-70, Kaunas</b></div>
            </div>
          </div>
        </div>
        <div className="contact-form-wrap">
          {sent ? (
            <div className="contact-success">
              <span>✓</span>
              <h2>{lt ? "Žinutė gauta." : "Message received."}</h2>
              <p>
                {lt
                  ? "Ačiū — susisieksime jūsų nurodytu el. paštu."
                  : "Thank you — we’ll reply to the email you provided."}
              </p>
              <button
                onClick={() => {
                  setSent(false);
                  setForm({
                    name: "",
                    email: "",
                    organization: "",
                    topic: "general",
                    message: "",
                  });
                }}
              >
                {lt ? "Siųsti kitą" : "Send another"}
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="contact-form-head">
                <span>01</span>
                <div><small>{lt ? "UŽKLAUSOS FORMA" : "INQUIRY FORM"}</small><h2>{lt ? "Kuo galime padėti?" : "How can we help?"}</h2></div>
              </div>
              <div className="contact-row">
                <label>
                  {lt ? "Jūsų vardas" : "Your name"}
                  <input
                    required
                    minLength={2}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={lt ? "Vardas, pavardė" : "Full name"}
                  />
                </label>
                <label>
                  {lt ? "El. paštas" : "Email"}
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="name@email.com"
                  />
                </label>
              </div>
              <label>
                {lt ? "Organizacija (nebūtina)" : "Organisation (optional)"}
                <input
                  value={form.organization}
                  onChange={(e) =>
                    setForm({ ...form, organization: e.target.value })
                  }
                />
              </label>
              <label>
                {lt ? "Kuo galime padėti?" : "How can we help?"}
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                >
                  <option value="general">
                    {lt ? "Bendras klausimas" : "General question"}
                  </option>
                  <option value="project">
                    {lt ? "Projektas" : "Project"}
                  </option>
                  <option value="partnership">
                    {lt ? "Partnerystė" : "Partnership"}
                  </option>
                  <option value="volunteering">
                    {lt ? "Savanorystė" : "Volunteering"}
                  </option>
                  <option value="media">{lt ? "Žiniasklaida" : "Media"}</option>
                </select>
              </label>
              <label>
                {lt ? "Jūsų žinutė" : "Your message"}
                <textarea
                  required
                  minLength={10}
                  maxLength={5000}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder={
                    lt
                      ? "Kuo daugiau konteksto, tuo tiksliau galėsime atsakyti…"
                      : "The more context, the better our answer…"
                  }
                />
              </label>
              {error && <p className="contact-error">{error}</p>}
              <button className="contact-submit" disabled={sending}>
                {sending
                  ? lt
                    ? "Siunčiama…"
                    : "Sending…"
                  : lt
                    ? "Siųsti užklausą ↗"
                    : "Send inquiry ↗"}
              </button>
              <small>
                {lt
                  ? "Pateikdami formą sutinkate, kad jūsų duomenys būtų naudojami atsakymui į užklausą."
                  : "By submitting, you agree that your data may be used to respond to your inquiry."}
              </small>
            </form>
          )}
        </div>
      </section>
      <PublicFooter lang={lang} />
    </main>
  );
}
