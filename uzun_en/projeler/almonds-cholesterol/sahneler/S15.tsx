// Sahne 15 — ölçülen kolesterol; kalp krizi ve inme test edilmedi.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(2, "different question"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        <Etiket t={t} bas={K(0, "cholesterol")} bitis={K(1, "heart attacks") - 0.2} capa={[420, 480]} konum={[640, 160]}
          metin="BLOOD CHOLESTEROL" renk={RENK.mercan} />
      </Kamera>
      <Liste t={t} x={1070} y={200} isaret="onay" boyut={38} ogeler={[{ bas: K(0, "measured"), metin: "Cholesterol: measured" }]} />
      <BaslikBlok t={t} bas={K(1, "did not test")} satirlar={b.satirlar} x={1070} y={390} boyut={136} />
      <Liste t={t} x={1070} y={665} isaret="carpi" boyut={38} ogeler={[
        { bas: K(1, "heart attacks"), metin: "Heart attacks: not tested", renk: RENK.mercan },
        { bas: K(1, "strokes"), metin: "Strokes: not tested", renk: RENK.mercan },
      ]} />
      <div style={{ position: "absolute", left: 1070, top: 860, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 34px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 2 }}>A DIFFERENT QUESTION</div>
    </>
  );
};

export default S15;
