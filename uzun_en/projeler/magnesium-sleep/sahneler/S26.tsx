// Sahne 26 — çok yüksek doz: yaklaşık 730 mg'a kadar, takviye sınırının yaklaşık iki katı. Evde denenmemeli.
import React from "react";
import { BaslikBlok, IkonYol, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "not something"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1760])} />
      <BaslikBlok t={t} bas={K(0, "very high")} satirlar={["VERY HIGH", "DOSES"]} x={90} y={250} boyut={100} />
      <VurguRozet t={t} bas={K(0, "730")} vurgu="≈730 MG" not="a day, at the top end" x={340} y={500} genislik={500} boyut={110} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "twice")} vurgu="≈2×" not="the supplement limit" x={1590} y={240} genislik={420} boyut={140} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1590, top: 570, width: 420, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
        display: "flex", flexDirection: "column", alignItems: "center", gap: 10, background: RENK.lacivert, borderRadius: 26,
        padding: "20px 10px", fontFamily: INTER, fontWeight: 800, fontSize: 34, color: "#fff", textAlign: "center" }}>
        <IkonYol ad="uyari" boyut={70} renk={RENK.altinAcik} kalinlik={4} />
        DON'T COPY AT HOME
      </div>
    </>
  );
};

export default S26;
