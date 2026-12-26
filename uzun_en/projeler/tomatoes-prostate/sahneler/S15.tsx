// Sahne 15 — ölümcül kanser: yaklaşık %28 daha düşük risk; ilişki, kanıt değil.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Ikon, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "These are") - 0.3, t3 = K(2, "Still") - 0.2;
  const tCause = K(1, "can't show");
  const a2 = eout(ilerle(t, t2 + 0.3, 0.5)) * sol(t, t3);
  const aC = eout(ilerle(t, tCause, 0.5)) * sol(t, t3);
  const kutu = (ust: number, metin: string, a: number, renk: string) => (
    <div style={{ position: "absolute", left: 1250, top: ust, width: 500, opacity: a, textAlign: "center", padding: "22px 0",
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, fontFamily: ANTON, fontSize: 52, lineHeight: "66px",
      color: RENK.lacivert }}>{metin}</div>
  );
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [0, 50, 1760])}>
        <Etiket t={t} bas={K(0, "ate the most")} capa={[600, 460]} konum={[860, 220]} metin="LYCOPENE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "lethal")} bitis={t2} satirlar={["LETHAL CANCER"]} x={1500} y={240} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "28 percent")} bitis={t2} vurgu="–28%" not="an association, not proof" x={1500} y={350} genislik={500} boyut={170} />
      <Not t={t} bas={t2 + 0.3} bitis={t3} metin="PATTERNS, NOT CAUSE" x={1500} y={160} boyut={42} hiza="orta" genislik={640} agirlik={800} />
      {kutu(260, "WHAT PEOPLE ATE", a2, RENK.lacivert)}
      {kutu(640, "THE DIFFERENCE", aC, RENK.lacivert)}
      <div style={{ position: "absolute", left: 1496, top: 385, width: 8, height: 225 * aC, background: RENK.gri, opacity: aC }} />
      <Ikon t={t} bas={K(1, "caused")} bitis={t3} ad="soru" x={1500} y={500} boyut={130} zemin={RENK.mercan} />
      <Not t={t} bas={K(1, "tomatoes")} bitis={t3} metin="not shown to be caused by tomatoes" x={1500} y={790} boyut={30} hiza="orta" genislik={640} />
      <BaslikBlok t={t} bas={K(2, "lethal")} satirlar={["LETHAL DISEASE", "MATTERS MOST"]} x={1500} y={340} boyut={108} hiza="orta" />
      <Not t={t} bas={K(2, "researchers took")} metin="so researchers took note" x={1500} y={580} boyut={40} hiza="orta" genislik={640} />
    </>
  );
};

export default S15;
