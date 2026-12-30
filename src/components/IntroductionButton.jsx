import { canPlayIntroduction, playIntroduction } from "../introduction-speech.js";

export default function IntroductionButton({ className }) {
  const available = canPlayIntroduction();

  return (
    <button
      className={className}
      type="button"
      aria-label="Hear SomiReddy Chandra Shekhar Reddy introduce himself"
      disabled={!available}
      title={available ? undefined : "Speech synthesis is unavailable in this browser."}
      onClick={playIntroduction}
    >
      {available ? "Hear full intro" : "Speech unavailable"}
    </button>
  );
}
