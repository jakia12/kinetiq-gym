import React from "react";

export default function Statistics() {
  return (
    <section id="about-stats" class="stats">
      <div
        class="stat"
        data-value="98"
        data-suffix="%"
        data-label="Client Satisfaction"
      ></div>
      <div
        class="stat"
        data-value="10"
        data-suffix="+"
        data-label="Years of Experience"
      ></div>
      <div
        class="stat"
        data-value="17"
        data-suffix="k"
        data-label="People Trained"
      ></div>
      <div
        class="stat"
        data-value="90"
        data-suffix="%"
        data-label="Personalized Plans"
      ></div>
    </section>
  );
}
