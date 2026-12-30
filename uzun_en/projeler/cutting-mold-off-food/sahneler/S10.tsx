// Sahne 10 — iki örnek toksin: aflatoksin (mısır, yer fıstığı) ve okratoksin A.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, altBas: number, x: number, ad: string, etki: string, kanit: string, renk: string) => {
    const a = eout(ilerle(t, bas, 0.5)), b = eout(ilerle(t, altBas, 0.5));
    return (
      <div style={{ position: "absolute", left: x, top: 640, width: 400, opacity: a, transform: `translateY(${(1 - a) * 18}px)`,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 16px 18px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 48, color: RENK.lacivert, whiteSpace: "nowrap" }}>{ad}</div>
        <div style={{ opacity: b }}>
          <div style={{ fontFamily: ANTON, fontSize: 40, color: renk, whiteSpace: "nowrap" }}>{etki}</div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: RENK.gri }}>{kanit}</div>
        </div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "corn")} capa={[800, 300]} konum={[360, 190]} metin="CORN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "peanuts")} capa={[1100, 390]} konum={[1570, 220]} metin="PEANUTS" renk={RENK.altin} />
      </Kamera>
      {kart(K(0, "aflatoxins"), K(0, "liver cancer"), 60, "AFLATOXINS", "LIVER CANCER", "IN PEOPLE", RENK.mercan)}
      {kart(K(1, "ochratoxin A"), K(1, "harming the kidneys"), 1460, "OCHRATOXIN A", "KIDNEY HARM", "IN ANIMAL STUDIES", RENK.altin)}
    </>
  );
};

export default S10;
