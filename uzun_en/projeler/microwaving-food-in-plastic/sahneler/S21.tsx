// Sahne 21 — "BPA free" kaplar; 2011: 455 plastik, ~%71'i hücrede östrojen benzeri etki.
import React from "react";
import { ANTON, AbsoluteFill, Baslik, INTER, Kamera, KaynakEtiketi, Ortu, RENK, SP, VurguRozet, einout, eout, ilerle, kagit,
  kelimeZamani, pop } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tOran = c[2].bas;
  const zoom = ilerle(t, 0, s.sure);
  // 455 rozetine yer açmak için görsel aşağı kayar
  const kay = einout(ilerle(t, c[1].bas, 1.2));
  const pOrtu = eout(ilerle(t, tOran - 0.15, 0.6));
  const pHalka = eout(ilerle(t, K(2, "71"), 1.3));
  const [sH, aH] = pop(t, tOran + 0.1, 0.5);
  const R = 190, C = 2 * Math.PI * R;
  const hap = (ifade: string, metin: string, y: number, renk: string) => {
    const [sc, al] = pop(t, K(2, ifade), 0.5);
    return (
      <div style={{ position: "absolute", left: 930, top: y, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "14px 36px", fontFamily: INTER,
        fontWeight: 800, fontSize: 34, letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap" }}>{metin}</div>
    );
  };
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "#F5F1E6" }} />
      <Kamera gorsel="tam/21" sinirla={false} pencere={[20 * zoom, -150 * kay + 10 * zoom, 1920 - 40 * zoom]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 320, opacity: kay,
        background: `linear-gradient(to bottom, ${kagit(1)} 0%, ${kagit(0.9)} 45%, ${kagit(0)} 100%)` }} />
      <Baslik t={t} bas={K(0, "BPA free") - 0.3} bitis={c[1].bas - 0.1} metin={"MARKED “BPA FREE”?"} x={960} y={130} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "455")} bitis={tOran - 0.2} vurgu="455" not="food-contact plastics tested" x={960} y={60} genislik={520} boyut={130} />
      <Ortu a={0.95 * pOrtu} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aH} transform={`translate(600 540) scale(${sH})`}>
          <circle r={R} fill="none" stroke={RENK.murekkep} strokeOpacity={0.12} strokeWidth={62} />
          <circle r={R} fill="none" stroke={RENK.mercan} strokeWidth={62} transform="rotate(-90)"
            strokeDasharray={`${C * 0.71 * pHalka} ${C}`} />
          <text textAnchor="middle" y={42} style={{ fontFamily: ANTON, fontSize: 118, fill: RENK.lacivert }}>≈71%</text>
        </g>
      </svg>
      {t >= tOran && (
        <>
          {hap("released", "RELEASED SOMETHING", 335, RENK.lacivert)}
          {hap("estrogen", "ACTED LIKE ESTROGEN", 450, RENK.mercan)}
          {hap("cells", "ON CELLS IN A DISH", 565, RENK.altin)}
          {hap("even before", "EVEN BEFORE HEATING", 680, RENK.koyuYesil)}
        </>
      )}
      {s.meta.etiket && <KaynakEtiketi t={t} bas={c[1].bas} metin={s.meta.etiket} />}
    </>
  );
};

export default S21;
