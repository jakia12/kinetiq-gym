"use client";

const WORDS = [
  "Focus",
  "Growth",
  "Confidence",
  " Discipline ",
  "Vision",
  " Energy",
];

// We render the words twice in each track to create a seamless loop.
const Track = ({ variant }) => {
  const isLeft = variant === "left";
  const textClass = isLeft ? "marquee-text-two" : "marquee-text";
  const icon = isLeft
    ? "https://cdn.prod.website-files.com/68075440b629ae072b955885/68176a159735081b4412abfe_Marquee%20Item%20Logo.png"
    : "https://cdn.prod.website-files.com/68075440b629ae072b955885/68176a15336e9ad678f1ebac_Marquee%20Item%20Logo-1.png";

  const items = (
    <>
      {WORDS.map((w, i) => (
        <div className="marquee-item-wrap" key={`${variant}-${i}`}>
          <img src={icon} alt="" loading="lazy" className="marquee-item-logo" />
          <div className={textClass}>{w}</div>
        </div>
      ))}
    </>
  );

  return (
    <div
      className={
        isLeft
          ? "marquee-left-align marquee-scroll-left"
          : "marquee-right-align marquee-scroll-right"
      }
    >
      {items}
      {items}
    </div>
  );
};

export default function Marquee() {
  return (
    <section className="marketing-logo">
      <div className="marquee-wrapper">
        <div className="marquee-one">
          <Track variant="left" />
        </div>

        <div className="marquee-two">
          <Track variant="right" />
        </div>
      </div>
    </section>
  );
}
