// Sahne 12 — kereviz tozu resmî listede yok; etikette "uncured" zorunlu.
import React from "react";
import { ANTON, Etiket, IkonYol, INTER, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHam = K(1, "ham"), tSart = K(1, "rules require"), tUn = K(1, "uncured");
  const [s1, a1] = pop(t, K(0, "not"), 0.5);
  const [s2, a2] = pop(t, tSart, 0.5);
  const pu = eout(ilerle(t, tUn, 0.45));
  const kart: React.CSSProperties = { position: "absolute", left: 790, top: 190, display: "flex", alignItems: "center", gap: 22,
    background: RENK.kagitAcik, borderRadius: 24, whiteSpace: "nowrap", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" };
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "Celery powder")} capa={[1420, 300]} konum={[1640, 540]} metin="CELERY POWDER" renk={RENK.yesil} />
        <Etiket t={t} bas={tHam} capa={[640, 760]} konum={[270, 820]} metin="HAM OR SIMILAR" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <div style={{ ...kart, opacity: a1 * sol(t, tSart - 0.3), transform: `translate(-50%, 0) scale(${s1})`,
        border: `4px solid ${RENK.mercan}`, padding: "14px 40px 14px 16px", fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>
        <span style={{ width: 62, height: 62, borderRadius: "50%", background: RENK.mercan, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad="carpi" boyut={38} renk="#fff" />
        </span>
        NOT ON THE OFFICIAL CURING AGENT LIST
      </div>
      {/* zorunlu kelime ürün adının önüne kayar */}
      <div style={{ ...kart, opacity: a2, transform: `translate(-50%, 0) scale(${s2})`, border: `4px solid ${RENK.lacivert}`,
        padding: "8px 40px", fontFamily: ANTON, fontSize: 96, color: RENK.lacivert, gap: 28 }}>
        <span style={{ color: RENK.mercan, opacity: pu, transform: `translateY(${(1 - pu) * -40}px)`, borderBottom: `8px solid ${RENK.mercan}`, lineHeight: 1.15 }}>UNCURED</span>
        <span>HAM</span>
      </div>
    </>
  );
};

export default S12;
