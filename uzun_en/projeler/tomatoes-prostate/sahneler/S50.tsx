// Sahne 50 — PSA taraması: sağda yaşa göre iki kart.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; altBas: number; yas: string; metin: string; renk: string; top: number }> = ({
  t, bas, altBas, yas, metin, renk, top,
}) => {
  const p = eout(ilerle(t, bas, 0.55));
  const a = eout(ilerle(t, altBas, 0.5));
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1130, top, width: 750, height: 210, opacity: p, transform: `translateX(${(1 - p) * 40}px)`,
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.16)",
      display: "flex", alignItems: "center" }}>
      <div style={{ width: 300, textAlign: "center", fontFamily: ANTON, fontSize: 92, color: renk, whiteSpace: "nowrap" }}>{yas}</div>
      <div style={{ flex: 1, paddingRight: 24, opacity: a, fontFamily: INTER, fontWeight: 800, fontSize: 36, lineHeight: 1.3, color: RENK.lacivert }}>{metin}</div>
    </div>
  );
};

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1840])}>
        {/* alttaki sahte imzalar kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 0, top: 1036, width: 1140, height: 44, background: kagit(1) }} />
      </Kamera>
      <Baslik t={t} bas={K(0, "screening")} metin={s.meta.baslik?.satirlar[0] ?? ""} x={1130} y={210} boyut={112} renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "screening") + 0.4} metin={s.meta.baslik?.not ?? ""} x={1136} y={285} boyut={32} renk={RENK.gri} />
      <KaynakEtiketi t={t} bas={K(0, "US Preventive")} metin="US PREVENTIVE SERVICES TASK FORCE" />
      <Kart t={t} bas={K(0, "men aged")} altBas={K(0, "decide")} yas="55–69" metin="Decide individually with your clinician" renk={RENK.koyuYesil} top={390} />
      <Kart t={t} bas={K(0, "advises against")} altBas={K(0, "routine")} yas="70+" metin="Advises against routine PSA testing" renk={RENK.mercan} top={640} />
    </>
  );
};

export default S50;
