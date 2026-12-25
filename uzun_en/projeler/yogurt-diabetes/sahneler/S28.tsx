// Sahne 28 — Danone istedi, FDA Mart 2024'te itiraz etmeyeceğini söyledi.
import React from "react";
import { BaslikBlok, Baslik, INTER, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sc, al] = pop(t, K(1, "carefully"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1790])} />
      <Panel a={eout(ilerle(t, 0, 0.5))} taraf="sol" genislik={960} opak={0.97} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={0.1} bitis={c[1].bas - 0.15} satirlar={["DANONE", "NORTH AMERICA"]} x={80} y={360} boyut={88} />
      <Not t={t} bas={K(0, "yogurt maker")} bitis={c[1].bas - 0.15} metin="A yogurt maker asked for it" x={84} y={545} boyut={38} />
      <Baslik t={t} bas={K(1, "March")} metin="MARCH 2024" x={80} y={300} boyut={96} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(1, "would not")} satirlar={["FDA: WOULD", "NOT OBJECT"]} x={80} y={460} boyut={88}
        renkler={[RENK.lacivert, RENK.koyuYesil]} />
      <div style={{ position: "absolute", left: 80, top: 670, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 999, padding: "14px 32px", fontFamily: INTER,
        fontWeight: 800, fontSize: 32, letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap" }}>CAREFULLY WORDED VERSION</div>
    </>
  );
};

export default S28;
