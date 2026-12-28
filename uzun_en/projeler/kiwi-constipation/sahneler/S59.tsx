// Sahne 59 — özet 3: dört adımlık kontrol listesi.
import React from "react";
import { Etiket, INTER, Kamera, Liste, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, 0.1, 0.5));
  return (
    <>
      <Kamera gorsel="tam/59" pencere={kameraYolu(t, s.sure, [10, 6, 1900], [40, 30, 1830])}>
        <Etiket t={t} bas={K(0, "four weeks")} capa={[640, 420]} konum={[250, 190]} metin="KIWI" renk={RENK.yesil} />
      </Kamera>
      {/* bardağın sağındaki boş kâğıtta liste kartı */}
      <div style={{ position: "absolute", left: 1420, top: 140, width: 466, height: 480, opacity: a, background: kagit(0.95),
        border: `3px solid ${RENK.lacivert}`, borderRadius: 24, boxShadow: "0 10px 26px rgba(48,40,34,0.16)", boxSizing: "border-box" }}>
        <div style={{ textAlign: "center", paddingTop: 24, fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 5,
          color: RENK.altin }}>CHECKLIST</div>
      </div>
      <Liste t={t} x={1444} y={240} aralik={92} boyut={28} genislik={430} ogeler={[
        { bas: K(0, "Try it"), metin: "TRY 4 WEEKS" },
        { bas: K(0, "skip it"), metin: "ALLERGIC? SKIP IT", renk: RENK.mercan },
        { bas: K(0, "check first"), metin: "KIDNEY DISEASE? ASK", renk: RENK.altin },
        { bas: K(0, "warning signs"), metin: "WARNING? SEE DOCTOR", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S59;
