// Sahne 49 — adım 1: güç antrenmanı. Solda nesne etiketleri, sağda başlık ve doktor uyarısı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDok = K(2, "Ask your doctor");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 22, 1860])}>
        {/* kavanozdaki sahte yazı boş etiketle örtülür */}
        <div style={{ position: "absolute", left: 953, top: 229, width: 56, height: 81, background: "#F1EADF",
          border: "2px solid #6E625A", borderRadius: 4, boxSizing: "border-box" }} />
        <Etiket t={t} bas={K(0, "protein")} bitis={tDok} capa={[1000, 320]} konum={[1000, 590]} metin="PROTEIN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "chair stands")} capa={[500, 520]} konum={[710, 425]} metin="CHAIR STANDS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "light weights")} capa={[780, 850]} konum={[1020, 760]} metin="LIGHT WEIGHTS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "bands")} capa={[420, 695]} konum={[170, 780]} metin="BANDS" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "strength training")} satirlar={s.meta.baslik!.satirlar} x={1260} y={220} boyut={104} />
      <VurguRozet t={t} bas={K(0, "two")} bitis={tDok - 0.2} vurgu="2–3" not="DAYS A WEEK" x={1500} y={460} />
      <Not t={t} bas={tDok} metin="ASK YOUR DOCTOR IF YOU HAVE" x={1262} y={480} boyut={32} agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={1262} y={560} isaret="nokta" genislik={600} ogeler={[
        { bas: K(2, "heart"), metin: "HEART PROBLEMS", renk: RENK.mercan },
        { bas: K(2, "joint"), metin: "JOINT PROBLEMS", renk: RENK.mercan },
        { bas: K(2, "balance"), metin: "BALANCE PROBLEMS", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S49;
