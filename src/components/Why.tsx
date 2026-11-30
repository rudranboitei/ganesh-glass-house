import { Cta, Eyebrow, FRAME, REVEAL, delay } from "./styles";

const FEATURES = [
  {
    title: "Glass Expertise",
    text: "Help with glass-related requirements for your space.",
    path: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",
    d: 0,
    pr: "pr-4",
  },
  {
    title: "One-Stop Supply",
    text: "Glass and building materials under one roof.",
    path: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5",
    d: 90,
    pr: "pr-3",
  },
  {
    title: "Easy To Find",
    text: "Right at Sahoo Market, Kuakhia.",
    path: "M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z",
    circle: true,
    d: 180,
    pr: "pr-4",
  },
  {
    title: "Open All Week",
    text: "Monday to Sunday, 9 AM to 8 PM.",
    path: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
    d: 270,
    pr: "pr-3",
  },
];

export default function Why() {
  return (
    <section id="why" className="py-18 md:py-25">
      <div className={FRAME}>
        <div className="gap-6.5 relative z-1 grid md:px-8 md:grid-cols-[repeat(4,1fr)] px-0!">
          <div className="md:px-8 md:col-[span_3]">
            <Eyebrow className="mb-6.5">Why Choose Us</Eyebrow>
            <h2 data-reveal="" style={delay(140)} className={`font-medium tracking-[-.04em] leading-[1.1] text-[length:clamp(28px,4.4vw,56px)] max-w-[1100px] ${REVEAL}`}>
              Get the job done with a store you can trust.
            </h2>
          </div>
          <Cta
            href="#enquiry"
            label="Get a free quote"
            className="mt-1.5 md:px-8 md:mt-0 md:justify-self-start md:self-start md:col-[4]"
          />
        </div>

        <div className="px-3.5 relative z-1 grid grid-cols-[1fr_1fr] md:px-0 md:grid-cols-[repeat(4,1fr)] md:mt-15">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              data-reveal=""
              style={f.d ? delay(f.d) : undefined}
              className={`pt-7.5 ${f.pr} pb-13.5 pl-3.5 [transition:background_.3s] md:px-8 ${REVEAL} hover:bg-[color-mix(in_srgb,var(--color-brand)_5%,transparent)] group/div`}
            >
              <svg
                viewBox="0 0 24 24"
                className="inline [vertical-align:baseline] w-7.5 h-7.5 stroke-ink fill-none stroke-[1.4] [stroke-linecap:round] [stroke-linejoin:round] mb-4.5 [transition:transform_.4s] group-hover/div:[transform:scale(1.15)_rotate(-6deg)]"
              >
                <path d={f.path} />
                {f.circle && <circle cx="12" cy="10" r="2.5" />}
              </svg>
              <h4 className="font-medium tracking-[-.03em] leading-[1.05] text-[21px] mb-2">{f.title}</h4>
              <p className="text-mut text-[15px] max-w-[300px]">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
