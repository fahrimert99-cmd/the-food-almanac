// Sahne 52 — süt alerjisi, laktoz, böbrek.
import React from "react";
import { Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; ad: string; metin: string; renk: string }> = ({ t, bas, y, ad, metin, renk }) => {
  const p = eout(ilerle(t, bas, 0.5));
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 56, top: y, width: 490, opacity: p, transform: `translateX(${(1 - p) * -40}px)`,
      background: "#FCF8EC", borderLeft: `12px solid ${renk}`, borderRadius: 20, boxShadow: "0 10px 26px rgba(48,40,34,0.16)",
      padding: "18px 22px 20px 24px", boxSizing: "border-box", fontFamily: INTER, fontWeight: 800 }}>
      <div style={{ fontSize: 30, color: renk, letterSpacing: 1 }}>{ad}</div>
      <div style={{ fontSize: 26, lineHeight: 1.3, color: RENK.lacivert, marginTop: 6 }}>{metin}</div>
    </div>
  );
};

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "yogurt")} metin="YOGURT" renk={RENK.altin} capa={[900, 640]} konum={[800, 320]} />
      </Kamera>
      <Kart t={t} bas={K(0, "Skip")} y={120} ad="MILK ALLERGY" metin="SKIP DAIRY YOGURT" renk={RENK.mercan} />
      <Kart t={t} bas={K(1, "lactose")} y={300} ad="LACTOSE INTOLERANCE" metin="OFTEN EASIER THAN MILK · START SMALL" renk={RENK.altin} />
      <Kart t={t} bas={K(2, "kidney")} y={520} ad="KIDNEY DISEASE" metin="ASK YOUR CARE TEAM HOW MUCH FITS" renk={RENK.koyuYesil} />
    </>
  );
};

export default S52;
