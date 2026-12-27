// Sahne 49 — böbrek hastalığı/taşı olanlar önce ekibine danışsın.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, 0.15, 0.5);
  const haplar = [["dairy", "DAIRY"], ["protein", "PROTEIN"], ["calcium", "CALCIUM"]];
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1830])}>
        {/* sağ sayfadaki sahte yazıyı sayfa rengiyle ört */}
        <div style={{ position: "absolute", left: 1680, top: 580, width: 330, height: 300,
          background: "radial-gradient(closest-side, #E9E1CF 0%, #E9E1CF 72%, rgba(233,225,207,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "kidney disease")} capa={[1160, 700]} konum={[640, 890]} metin="KIDNEY DISEASE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "kidney stones")} capa={[1480, 720]} konum={[1650, 920]} metin="KIDNEY STONES" renk={RENK.mercan} />
      </Kamera>
      {/* uyarı kartı: kitap sırtındaki sahte yazıyı da kapatır */}
      <div style={{ position: "absolute", left: 1110, top: 110, width: 770, height: 440, boxSizing: "border-box", borderRadius: 28,
        background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, boxShadow: "0 16px 36px rgba(20,14,10,0.4)",
        transform: `scale(${0.9 + 0.1 * sc})`, opacity: al }} />
      <Baslik t={t} bas={0.3} metin="BEFORE ADDING MORE" x={1495} y={175} boyut={28} renk={RENK.altin} font="inter" aralik={4} hiza="orta" />
      <Baslik t={t} bas={K(0, "kidney disease")} bitis={K(0, "check with") - 0.1} metin="KIDNEY CONCERNS?" x={1495} y={310} boyut={80} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(0, "check with")} metin="CHECK WITH YOUR" x={1495} y={265} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "care team")} metin="CARE TEAM" x={1495} y={360} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1110, width: 770, top: 445, display: "flex", justifyContent: "center", gap: 18 }}>
        {haplar.map(([ifade, m]) => {
          const [s2, a2] = pop(t, K(0, ifade), 0.45);
          return <div key={m} style={{ transform: `scale(${s2})`, opacity: a2, fontFamily: INTER, fontWeight: 800, fontSize: 30,
            color: RENK.lacivert, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 26px" }}>{m}</div>;
        })}
      </div>
    </>
  );
};

export default S49;
