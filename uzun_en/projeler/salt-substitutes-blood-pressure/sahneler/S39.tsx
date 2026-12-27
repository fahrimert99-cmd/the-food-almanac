// Sahne 39: potasyumu yükseltebilen tansiyon ilaçları.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const kartlar = [
    { bas: K(1, "ACE"), ust: "ACE INHIBITORS", alt: "like lisinopril", tAlt: K(1, "lisinopril") },
    { bas: K(1, "ARBs"), ust: "ARBs", alt: "like losartan", tAlt: K(1, "losartan") },
  ];
  const b2 = c[2].bas - 0.2;
  const [rs, ra] = pop(t, K(0, "raise potassium"), 0.5);
  const [cs, ca] = pop(t, K(2, "check"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "blood pressure")} bitis={b2} capa={[330, 500]} konum={[260, 170]} metin="BLOOD PRESSURE" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "daily")} capa={[545, 790]} konum={[960, 900]} metin="DAILY PILL" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={0.4} satirlar={["ACE AND ARBs"]} x={1500} y={220} boyut={104} hiza="orta" />
      <div style={{ position: "absolute", left: 1500, top: 340, transform: `translate(-50%,0) scale(${rs})`, opacity: ra * sol(t, b2),
        fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.mercan, whiteSpace: "nowrap" }}>CAN RAISE POTASSIUM</div>
      {kartlar.map((k, i) => {
        const [ks, ka] = pop(t, k.bas, 0.5);
        const [as_, aa] = pop(t, k.tAlt, 0.4);
        return (
          <div key={k.ust} style={{ position: "absolute", left: 1220, top: 430 + i * 180, width: 560, height: 150, opacity: ka, transform: `scale(${ks})`,
            background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 24, textAlign: "center" }}>
            <div style={{ fontFamily: ANTON, fontSize: 54, lineHeight: "80px", color: RENK.lacivert }}>{k.ust}</div>
            <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 34, color: RENK.koyuYesil, opacity: aa, transform: `scale(${as_})` }}>{k.alt}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1500, top: 810, transform: `translate(-50%,0) scale(${cs})`, opacity: ca, background: RENK.lacivert,
        color: "#fff", borderRadius: 999, padding: "18px 40px", fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 2, whiteSpace: "nowrap" }}>
        CHECK THE BOTTLE NAME</div>
    </>
  );
};

export default S;
