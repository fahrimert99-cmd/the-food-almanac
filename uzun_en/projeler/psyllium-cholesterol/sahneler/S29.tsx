import React from "react";
import { Baslik, Etiket, INTER, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// HbA1c: üç aylık ortalama ve çıkar çatışması notu
const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const t3 = K(0, "three months");
  const [sc, al] = pop(t, K(1, "Note"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={0.3} capa={[560, 770]} konum={[320, 190]} metin="PSYLLIUM HUSK" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={0.05} metin="HbA1c" x={1520} y={190} boyut={130} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "average blood")} metin="average blood sugar" x={1520} y={272} hiza="orta" genislik={640} boyut={36} />
      {["MONTH 1", "MONTH 2", "MONTH 3"].map((m, i) => {
        const [c, a] = pop(t, t3 + i * 0.18, 0.4);
        return (
          <div key={m} style={{ position: "absolute", left: 1265 + i * 172, top: 345, width: 166, padding: "10px 0", textAlign: "center",
            background: RENK.yesil, color: "#fff", borderRadius: 12, opacity: a, transform: `scale(${c})`,
            fontFamily: INTER, fontWeight: 800, fontSize: 24 }}>{m}</div>
        );
      })}
      <VurguRozet t={t} bas={K(0, "nearly")} vurgu={b.vurgu!} not="points lower" x={1520} y={450} genislik={460} boyut={130} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1220, top: 700, width: 600, boxSizing: "border-box", padding: "22px 28px 22px 120px",
        background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 24, opacity: al, transform: `scale(${sc})`,
        fontFamily: INTER, fontWeight: 800, fontSize: 30, lineHeight: 1.35, color: RENK.lacivert,
        boxShadow: "0 10px 24px rgba(48,40,34,0.16)" }}>
        Some authors worked for the company that makes Metamucil
      </div>
      <Ikon t={t} bas={K(1, "authors")} ad="uyari" x={1284} y={785} boyut={80} zemin={RENK.mercan} />
    </>
  );
};

export default S29;
