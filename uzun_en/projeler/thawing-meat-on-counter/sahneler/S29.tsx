// Sahne 29 — zayıflamış bağışıklık; doktor ya da eczacıya sor.
import React from "react";
import { BaslikBlok, Kamera, RENK, SP, INTER, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; bitis: number; metin: string; x: number }> = ({ t, bas, bitis, metin, x }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: 220, transform: `translate(-50%,0) scale(${sc})`, opacity: al * sol(t, bitis),
      whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "12px 30px",
      fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>{metin}</div>
  );
};

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "Your doctor") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])} />
      <BaslikBlok t={t} bas={K(0, "immune system")} satirlar={["WEAKENED IMMUNE SYSTEM"]} x={960} y={130} boyut={92} hiza="orta"
        bitis={gec} />
      <Cip t={t} bas={K(0, "cancer treatment")} bitis={gec} metin="CANCER TREATMENT" x={730} />
      <Cip t={t} bas={K(0, "certain medicines")} bitis={gec} metin="CERTAIN MEDICINES" x={1200} />
      <BaslikBlok t={t} bas={K(1, "doctor")} satirlar={["ASK YOUR DOCTOR", "OR PHARMACIST"]} x={960} y={110} boyut={92} hiza="orta" />
    </>
  );
};

export default S29;
