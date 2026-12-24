// Sahne 19 — birinci olasılık: kavanoza giren tuz, şeker, hidrojene yağ (tahmin, test edilmedi).
import React from "react";
import { BaslikBlok, Etiket, INTER, IkonYol, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const [so, ao] = pop(t, K(2, "might offset") - 0.1, 0.5);
  const [sg, ag] = pop(t, K(3, "educated guess"), 0.5);
  const [sn, an] = pop(t, K(3, "did not test"), 0.5);
  const kart: React.CSSProperties = { position: "absolute", left: 1240, width: 610, boxSizing: "border-box", borderRadius: 26,
    background: "#FCF8EC", padding: "20px 30px", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert,
    boxShadow: "0 10px 26px rgba(48,40,34,0.18)" };
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        <Etiket t={t} bas={K(1, "salt")} capa={[300, 770]} konum={[150, 560]} metin="SALT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "sugar")} capa={[494, 885]} konum={[150, 930]} metin="SUGAR" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "hydrogenated")} capa={[850, 790]} konum={[920, 615]} metin="HYDROGENATED OIL" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "what goes")} satirlar={b?.satirlar ?? ["WHAT'S IN", "THE JAR"]} x={1490} y={200} boyut={112} hiza="orta" />
      <div style={{ ...kart, top: 450, border: `4px solid ${RENK.altin}`, opacity: ao, transform: `scale(${so})` }}>
        <div style={{ fontSize: 24, letterSpacing: 3, color: RENK.altin }}>REVIEW AUTHORS SUGGEST</div>
        <div style={{ fontSize: 34, lineHeight: 1.35 }}>Salt and hardened fats might offset the benefit</div>
      </div>
      <div style={{ ...kart, top: 660, border: `4px solid ${RENK.mercan}`, opacity: ag, transform: `scale(${sg})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36 }}>
          <IkonYol ad="soru" boyut={52} renk={RENK.mercan} />AN EDUCATED GUESS
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, marginTop: 10, color: RENK.mercan,
          opacity: an, transform: `scale(${sn})`, transformOrigin: "0 50%" }}>
          <IkonYol ad="carpi" boyut={52} renk={RENK.mercan} />NOT TESTED IN THE REVIEW
        </div>
      </div>
    </>
  );
};

export default S19;
