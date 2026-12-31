// Sahne 52 — bir haftadan uzun kullanım için doktor; uzun vadeli plan.
import React from "react";
import { BaslikBlok, INTER, Kamera, Liste, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik = c[1].bas - 0.2;
  const aP = eout(ilerle(t, K(1, "Cholesterol"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])} />
      <BaslikBlok t={t} bas={K(0, "not to take")} bitis={cik} satirlar={["MORE THAN", "A WEEK?"]} x={80} y={190} boyut={100} />
      <VurguRozet t={t} bas={K(0, "unless")} bitis={cik} vurgu="ASK FIRST" not="unless your doctor says so" x={890} y={130} genislik={460} boyut={76} />
      <div style={{ position: "absolute", left: 60, top: 100, width: 880, height: 370, borderRadius: 30, background: "#FCF8EC",
        border: `4px solid ${RENK.koyuYesil}`, opacity: aP * sol(t, 1e9), boxShadow: "0 12px 30px rgba(48,40,34,0.18)" }} />
      <div style={{ position: "absolute", left: 100, top: 130, opacity: aP, fontFamily: INTER, fontWeight: 800, fontSize: 28,
        letterSpacing: 5, color: RENK.altin }}>CHOLESTEROL CARE IS LONG TERM</div>
      <Liste t={t} x={100} y={220} aralik={110} boyut={40} genislik={800} ogeler={[
        { bas: K(1, "agree on a plan"), metin: "Agree on a plan" },
        { bas: K(1, "ask when"), metin: "Ask when to recheck your numbers" },
      ]} />
    </>
  );
};

export default S52;
