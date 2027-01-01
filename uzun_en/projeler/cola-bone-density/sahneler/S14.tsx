// Sahne 14 — karşılaştırma; yaş, kalsiyum, D vitamini, sigara ve alkol hesaba katıldı.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "age"), metin: "AGE" },
    { bas: K(0, "calcium"), metin: "CALCIUM" },
    { bas: K(0, "vitamin D"), metin: "VITAMIN D" },
    { bas: K(0, "smoking"), metin: "SMOKING" },
    { bas: K(0, "alcohol"), metin: "ALCOHOL" },
  ];
  const tAyar = K(0, "adjusting");
  const a = eout(ilerle(t, tAyar, 0.5));
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(0, "bone density")} bitis={tAyar} capa={[960, 320]} konum={[1500, 190]} metin="BONE DENSITY" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "drinking habits")} bitis={tAyar} capa={[520, 450]} konum={[190, 250]} metin="DRINKING HABITS" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "compared")} bitis={tAyar - 0.2} metin="COMPARED" x={70} y={120} boyut={84} renk={RENK.lacivert} />
      {/* ayarlanan etkenler: altta tek sıra */}
      <div style={{ position: "absolute", left: 70, top: 140, opacity: a, fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 5, color: RENK.altin }}>ADJUSTED FOR</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 855, display: "flex", justifyContent: "center", gap: 18 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.45);
          return (
            <div key={h.metin} style={{ opacity: al, transform: `scale(${sc})`, background: RENK.kagitAcik, border: `3px solid ${RENK.koyuYesil}`,
              borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert,
              boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>{h.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S14;
