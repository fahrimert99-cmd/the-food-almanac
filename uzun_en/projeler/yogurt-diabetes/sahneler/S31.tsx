// Sahne 31 — 28 gözlemsel çalışma: bir miktar güvenilir ama sınırlı kanıt.
import React from "react";
import { ANTON, BaslikBlok, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sayac } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t28 = K(0, "28");
  const [sc, al] = pop(t, t28, 0.6);
  const [sc2, al2] = pop(t, K(0, "limited"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        {/* sayı, kitabın boş kapağına yazılır */}
        <div style={{ position: "absolute", left: 640, top: 270, transform: `translate(-50%,0) scale(${sc})`, opacity: al, textAlign: "center",
          whiteSpace: "nowrap" }}>
          <div style={{ fontFamily: ANTON, fontSize: 220, lineHeight: 1.1, color: RENK.koyuYesil }}>{sayac(t, t28, 28, 0.8)}</div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: RENK.lacivert,
            opacity: eout(ilerle(t, K(0, "observational"), 0.4)) }}>OBSERVATIONAL<br />STUDIES</div>
        </div>
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "some credible")} satirlar={["SOME CREDIBLE", "EVIDENCE"]} x={1470} y={130} boyut={60} hiza="orta" />
      <div style={{ position: "absolute", left: 1470, top: 232, transform: `translate(-50%,0) scale(${sc2})`, opacity: al2, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 999, padding: "4px 30px", fontFamily: INTER,
        fontWeight: 800, fontSize: 34, letterSpacing: 2, color: RENK.mercan }}>BUT LIMITED</div>
    </>
  );
};

export default S31;
