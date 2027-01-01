// Sahne 32 — karbonat en iyisiydi ama 12 ve 15 dakika sürdü. İbresiz saate ibreler çizilir.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, einout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const CX = 1000, CY = 497;

const Ibre: React.FC<{ t: number; bas: number; dk: number; renk: string; boy: number }> = ({ t, bas, dk, renk, boy }) => {
  if (t < bas) return null;
  const aci = (dk * 6 * einout(ilerle(t, bas, 0.9)) * Math.PI) / 180;
  return <line x1={CX} y1={CY} x2={CX + Math.sin(aci) * boy} y2={CY - Math.cos(aci) * boy} stroke={renk} strokeWidth={11} strokeLinecap="round" />;
};

const Satir: React.FC<{ t: number; bas: number; metin: string; renk: string; y: number }> = ({ t, bas, metin, renk, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 1540, top: y, transform: `translateX(-50%) scale(${sc})`, opacity: al, background: renk,
      color: "#fff", borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 30, whiteSpace: "nowrap" }}>{metin}</div>
  );
};

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSoda = K(0, "Baking soda"), tEn = K(0, "best");
  const tSure = K(1, "clearing the surface"), t12 = K(1, "12 minutes"), t15 = K(1, "15 minutes");
  const b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [20, 14, 1870], [60, 36, 1790])}>
        <Etiket t={t} bas={tSoda} capa={[230, 520]} konum={[330, 190]} metin="BAKING SODA WATER" renk={RENK.koyuYesil} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <Ibre t={t} bas={t15} dk={15} renk={RENK.mercan} boy={135} />
          <Ibre t={t} bas={t12} dk={12} renk={RENK.koyuYesil} boy={135} />
          {t >= t12 && <circle cx={CX} cy={CY} r={14} fill={RENK.murekkep} />}
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={tEn} satirlar={["BEST ON", "THE SURFACE"]} x={1540} y={260} boyut={96} hiza="orta" bitis={tSure - 0.1} />
      <BaslikBlok t={t} bas={tSure} satirlar={b?.satirlar ?? ["SOAK TIME"]} x={1540} y={220} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={t12} vurgu={b?.vurgu ?? "12–15"} not={b?.not} x={1540} y={320} genislik={500} boyut={150} />
      <Satir t={t} bas={t12 + 0.2} metin="12 MIN · ONE PESTICIDE" renk={RENK.koyuYesil} y={640} />
      <Satir t={t} bas={t15} metin="15 MIN · THE OTHER" renk={RENK.mercan} y={730} />
    </>
  );
};

export default S32;
