import { FAQS } from "@/data/faq";
import { Reveal } from "@/components/Reveal";

/** Answer-ready FAQ (AEO): real questions, concise factual answers.
    Mirrored as FAQPage JSON-LD injected at prerender time. */
export function Faq() {
  return (
    <section id="faq" className="relative overflow-x-clip py-10" aria-label="Frequently asked questions">
      <div className="wrap">
        <Reveal className="mb-10 max-w-[720px]">
          <span className="sec-tag">FAQ</span>
          <h2 className="mb-3 mt-[14px] text-[clamp(32px,4.4vw,46px)] font-extrabold">Questions, answered straight.</h2>
          <p className="m-0 text-[16.5px] text-soft">Who I am, what I have built, and how to reach me — in short.</p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {FAQS.map((f) => (
            <Reveal key={f.q} className="rounded-3xl border border-[rgba(255,120,110,0.15)] bg-gradient-to-[170deg] from-panel2 to-panel p-6">
              <h3 className="mb-2 text-[17px] font-extrabold">{f.q}</h3>
              <p className="m-0 text-[15px] leading-relaxed text-soft">{f.a}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
