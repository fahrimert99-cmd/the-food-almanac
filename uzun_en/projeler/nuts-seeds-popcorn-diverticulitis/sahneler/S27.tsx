// Sahne 27 — açık sorular: boş muayene sandalyesi ve sağda liste.
import React from "react";
import { BaslikBlok, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1830])}>
        {/* defterdeki sahte yazı kâğıt rengiyle örtülür */}
        <div style={{ position: "absolute", left: 730, top: 362, width: 130, height: 48, transform: "rotate(14deg)",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #FBF8EE 0%, #FBF8EE 72%, rgba(251,248,238,0) 100%)" }} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={["OPEN", "QUESTIONS"]} x={1230} y={240} boyut={118} />
      <Liste t={t} x={1230} y={520} boyut={36} aralik={106} genislik={650} isaret="nokta"
        ogeler={[
          { bas: K(0, "right after a flare"), metin: "Right after a flare?", renk: RENK.altin },
          { bas: K(0, "already knew"), metin: "People with known pouches?", renk: RENK.altin },
          { bas: K(1, "Food diaries"), metin: "Diaries and memory can err", renk: RENK.mercan },
        ]} />
    </>
  );
};

export default S27;
