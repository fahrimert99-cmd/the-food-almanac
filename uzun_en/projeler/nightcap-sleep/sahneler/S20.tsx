// Sahne 20 — gece uyanışı: tavan ve kadeh. Pencere, yastıktaki bozuk yüzü ve imzayı dışarıda bırakır.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSuc = K(1, "You might blame");
  const aK = eout(ilerle(t, K(0, "fall asleep"), 0.5)) * sol(t, tSuc - 0.2);
  const suclar = [
    { bas: K(1, "your age"), metin: "AGE?" },
    { bas: K(1, "your bladder"), metin: "BLADDER?" },
    { bas: K(1, "your worries"), metin: "WORRIES?" },
  ];
  const tIc = K(1, "suspect the drink");
  return (
    <AbsoluteFill>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [640, 380, 1130], [655, 390, 1090])}>
        <Etiket t={t} bas={tIc} capa={[955, 840]} konum={[1300, 730]} metin="THE DRINK" renk={RENK.altin} />
        {/* sağ alttaki sahte imza */}
        <div style={{ position: "absolute", left: 1610, top: 960, width: 200, height: 90,
          background: "radial-gradient(closest-side, #39414F 60%, rgba(57,65,79,0) 100%)" }} />
      </Kamera>
      <div style={{ position: "absolute", left: 70, top: 130, opacity: aK, background: RENK.kagitAcik, borderRadius: 22,
        padding: "18px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 40, color: RENK.lacivert }}>
        Asleep easily…
        <div style={{ color: RENK.mercan, opacity: eout(ilerle(t, K(0, "staring"), 0.5)) }}>awake hours later</div>
      </div>
      {suclar.map((o, i) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        return (
          <div key={o.metin} style={{ position: "absolute", left: 70, top: 130 + i * 108, transform: `scale(${sc})`, transformOrigin: "0% 50%",
            opacity: al * (1 - 0.35 * eout(ilerle(t, tIc, 0.5))), background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`,
            borderRadius: 999, padding: "14px 38px", fontFamily: INTER, fontWeight: 800, fontSize: 38, color: RENK.lacivert }}>{o.metin}</div>
        );
      })}
      <div style={{ position: "absolute", right: 70, top: 120, width: 640, height: 150, borderRadius: 26, background: RENK.kagitAcik,
        opacity: eout(ilerle(t, K(1, "never suspect"), 0.5)) }} />
      <Baslik t={t} bas={K(1, "never suspect")} metin="NEVER SUSPECTED" x={1530} y={195} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
    </AbsoluteFill>
  );
};

export default S20;
