// Sahne 46 — beşinci adım: zamanlama için eczacıya sor; levotiroksin ve levodopa.
import React from "react";
import { ANTON, BaslikBlok, Etiket, IkonYol, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Hap2: React.FC<{ t: number; bas: number; metin: string; renk: string }> = ({ t, bas, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ opacity: al, transform: `scale(${sc})`, background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999,
      padding: "12px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 1.5, color: RENK.lacivert, whiteSpace: "nowrap" }}>{metin}</div>
  );
};

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tThy = K(2, "Iron can"), tSaat = K(2, "four hours"), tDopa = K(3, "It can");
  const [sc, al] = pop(t, K(0, "Five"), 0.5);
  const p = eout(ilerle(t, tSaat, 0.9));
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [70, 45, 1780])}>
        <Etiket t={t} bas={K(1, "take iron")} bitis={tThy - 0.2} capa={[560, 640]} konum={[320, 850]} metin="IRON" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 70, top: 120, width: 110, height: 110, borderRadius: "50%", background: RENK.koyuYesil,
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 66,
        transform: `scale(${sc})`, opacity: al * sol(t, tThy - 0.25) }}>5</div>
      <BaslikBlok t={t} bas={K(1, "ask your")} bitis={tThy - 0.25} satirlar={["ASK YOUR", "PHARMACIST"]} x={220} y={160} boyut={92} />
      <Not t={t} bas={K(1, "about timing")} bitis={tThy - 0.25} metin="about timing" x={224} y={330} boyut={42} />

      <div style={{ position: "absolute", left: 70, top: 130, display: "flex", alignItems: "center", gap: 20, opacity: sol(t, tDopa - 0.25) }}>
        <Hap2 t={t} bas={tThy} metin="IRON" renk={RENK.mercan} />
        <span style={{ opacity: eout(ilerle(t, K(2, "weaken"), 0.4)), fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.gri }}>can weaken →</span>
        <Hap2 t={t} bas={K(2, "thyroid medicine")} metin="LEVOTHYROXINE" renk={RENK.koyuYesil} />
      </div>
      <div style={{ position: "absolute", left: 76, top: 245, display: "flex", alignItems: "center", gap: 24, opacity: eout(ilerle(t, K(2, "some product"), 0.4)) * sol(t, tDopa - 0.25) }}>
        <svg width={130} height={130} viewBox="0 0 130 130">
          <circle cx={65} cy={65} r={56} fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={6} />
          <path d={`M65 65 L65 17 A48 48 0 0 1 ${65 + 48 * Math.sin(p * 2 * Math.PI / 3)} ${65 - 48 * Math.cos(p * 2 * Math.PI / 3)} Z`} fill={RENK.altin} opacity={p > 0 ? 0.85 : 0} />
          <circle cx={65} cy={65} r={6} fill={RENK.lacivert} />
        </svg>
        <div>
          <div style={{ fontFamily: ANTON, fontSize: 76, lineHeight: 1.1, color: RENK.koyuYesil, opacity: p }}>4+ HOURS APART</div>
          <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 30, color: RENK.lacivert }}>advised on some product labels</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 70, top: 150, display: "flex", alignItems: "center", gap: 20 }}>
        <Hap2 t={t} bas={tDopa} metin="IRON" renk={RENK.mercan} />
        <span style={{ opacity: eout(ilerle(t, K(3, "also weaken"), 0.4)), display: "flex" }}><IkonYol ad="ok" boyut={52} renk={RENK.lacivert} /></span>
        <Hap2 t={t} bas={K(3, "levodopa")} metin="LEVODOPA" renk={RENK.koyuYesil} />
      </div>
      <Not t={t} bas={tDopa} metin="can also weaken it" x={80} y={250} boyut={34} />
      <Not t={t} bas={K(3, "Parkinson's")} metin="used for Parkinson's disease" x={80} y={305} boyut={36} agirlik={800} />
    </>
  );
};

export default S46;
