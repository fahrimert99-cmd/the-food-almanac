import React from "react";
import { Baslik, Etiket, Kamera, kameraYolu, kelimeZamani, KaynakEtiketi, RENK, SP, INTER, pop, IkonYol } from "../kutuphane";

// Sahne 21 — işlenmiş etin tanımı; kereviz tozu için istisna yok.
const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "no exception"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 56, 1800])}>
        <Etiket t={t} bas={K(1, "celery powder")} metin="STILL PROCESSED MEAT" capa={[1300, 650]} konum={[1620, 890]} renk={RENK.koyuYesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin="World Health Organization · cancer agency" bas={K(0, "World")} />
      <Baslik t={t} bas={K(0, "processed meat")} metin="PROCESSED MEAT" x={960} y={135} boyut={78} hiza="orta" renk={RENK.koyuYesil} />
      <AdimAkisiSatiri t={t} K={K} />
      <div style={{ position: "absolute", left: 960, top: 290, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        display: "flex", alignItems: "center", gap: 16, whiteSpace: "nowrap", background: RENK.mercan, color: "#fff",
        borderRadius: 999, padding: "10px 32px 10px 22px", fontFamily: INTER, fontWeight: 800, fontSize: 32 }}>
        <IkonYol ad="carpi" boyut={36} renk="#fff" />
        NO EXCEPTION FOR CELERY POWDER
      </div>
    </>
  );
};

// yöntemler: oklar olmadan yan yana haplar
const AdimAkisiSatiri: React.FC<{ t: number; K: (i: number, f: string) => number }> = ({ t, K }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", gap: 18 }}>
    {[["SALTING", "salting"], ["CURING", "curing"], ["FERMENTATION", "fermentation"], ["SMOKING", "smoking"], ["SIMILAR METHODS", "similar"]]
      .map(([metin, f]) => {
        const [sc, al] = pop(t, K(0, f), 0.45);
        return (
          <div key={f} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`,
            borderRadius: 999, padding: "9px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.murekkep,
            boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{metin}</div>
        );
      })}
  </div>
);
export default S21;
