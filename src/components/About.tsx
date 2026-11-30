import { EYEBROW_DOT, FRAME, REVEAL_L, delay } from "./styles";

export default function About() {
  return (
    <section className="pt-24 pb-27.5">
      <div className={FRAME}>
        <div className="px-3.5 gap-2 relative z-1 grid md:px-0 md:gap-0 md:grid-cols-[1fr_3fr]">
          <div
            data-reveal="l"
            className={`gap-2.5 flex items-center text-[14px] mb-2 md:px-8 md:mb-0 md:mt-1.5 ${REVEAL_L} ${EYEBROW_DOT}`}
          >
            Who we are
          </div>
          <p
            data-reveal="l"
            style={delay(90)}
            className={`text-[length:clamp(26px,3.7vw,50px)] font-medium tracking-[-.04em] leading-[1.1] max-w-none md:px-8 ${REVEAL_L}`}
          >
            Ganesh Glass House is a glass and building materials store located on Sahoo Market, Kuakhia, Odisha.
          </p>
        </div>
      </div>
    </section>
  );
}
