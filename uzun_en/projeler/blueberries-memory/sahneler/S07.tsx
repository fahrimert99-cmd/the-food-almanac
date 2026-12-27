// Sahne 7 — antosiyaninler ve flavonoid ailesi (iç içe daire).
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [s1, a1] = pop(t, K(1, "larger family"), 0.6);
  const [s2, a2] = pop(t, K(1, "plant pigments"), 0.6);
  const [s3, a3] = pop(t, K(1, "flavonoids"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1800])}>
        <Etiket t={t} bas={K(0, "anthocyanins")} capa={[960, 650]} konum={[1100, 930 - 80]} metin="ANTHOCYANINS" renk="#6A2A6E" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "deep blue")} satirlar={b.satirlar} x={1610} y={170} boyut={92} hiza="orta" />
      {/* büyük daire: flavonoidler; içindeki: bitki pigmentleri */}
      <div style={{ position: "absolute", left: 1610 - 230, top: 390, width: 460, height: 460, borderRadius: "50%", boxSizing: "border-box",
        border: `5px dashed ${RENK.altin}`, background: "rgba(252,248,236,0.9)", opacity: a1, transform: `scale(${s1})` }} />
      <div style={{ position: "absolute", left: 1610, top: 430, transform: `translateX(-50%) scale(${s3})`, opacity: a3,
        fontFamily: ANTON, fontSize: 52, color: RENK.altin, whiteSpace: "nowrap" }}>FLAVONOIDS</div>
      <div style={{ position: "absolute", left: 1610 - 150, top: 510, width: 300, height: 300, borderRadius: "50%", background: "#5B2E72",
        opacity: a2, transform: `scale(${s2})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        color: "#fff", fontFamily: INTER, fontWeight: 800, textAlign: "center" }}>
        <div style={{ fontSize: 32 }}>ANTHOCYANINS</div>
        <div style={{ fontSize: 24, fontWeight: 500, marginTop: 6 }}>plant pigments</div>
      </div>
    </>
  );
};

export default S07;
