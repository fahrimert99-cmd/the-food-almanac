// Sahne 7 — böbrekteki "kapı bekçisi" enzim: kortizolün aldosteron gibi davranmasını önler.
import React from "react";
import { BaslikBlok, Etiket, INTER, IkonYol, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kagit, kameraYolu,
  kelimeZamani, pop } from "../kutuphane";

const CX = 1530;

const Kutu: React.FC<{ t: number; bas: number; y: number; ad: string; alt: string; renk: string }> = ({ t, bas, y, ad, alt, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: CX - 270, top: y, width: 540, height: 116, boxSizing: "border-box", opacity: al,
      transform: `scale(${sc})`, background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, textAlign: "center",
      paddingTop: 14, fontFamily: INTER, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ fontWeight: 800, fontSize: 40, letterSpacing: 3, color: renk }}>{ad}</div>
      <div style={{ fontWeight: 500, fontSize: 26, color: RENK.lacivert }}>{alt}</div>
    </div>
  );
};

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKapi = K(1, "keep");
  const pKapi = eout(ilerle(t, tKapi, 0.6));
  const [sX, aX] = pop(t, K(1, "from acting"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 15, 1850])}>
        <div style={{ position: "absolute", left: 1760, top: 990, width: 160, height: 90,
          background: `radial-gradient(closest-side, ${kagit(1)} 70%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "kidneys")} capa={[300, 600]} konum={[200, 210]} metin="KIDNEYS" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "gatekeeper")} satirlar={s.meta.baslik!.satirlar} x={CX} y={190} boyut={96} hiza="orta" />
      <Kutu t={t} bas={K(1, "cortisol")} y={410} ad="CORTISOL" alt="the stress hormone" renk={RENK.lacivert} />
      {/* kapı: kortizol ile aldosteron etkisi arasındaki çubuk */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={CX - 270 * pKapi} y1={598} x2={CX + 270 * pKapi} y2={598} stroke={RENK.koyuYesil} strokeWidth={16}
          strokeLinecap="round" opacity={pKapi} />
      </svg>
      <div style={{ position: "absolute", left: CX, top: 578, transform: "translate(-50%, 0)", opacity: pKapi, background: RENK.koyuYesil,
        color: "#fff", borderRadius: 999, padding: "4px 24px", fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 3,
        whiteSpace: "nowrap" }}>GATEKEEPER ENZYME</div>
      <div style={{ position: "absolute", left: CX + 200, top: 648, width: 70, height: 70, borderRadius: "50%", background: RENK.mercan,
        opacity: aX, transform: `translate(-50%, -50%) scale(${sX})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <IkonYol ad="carpi" boyut={40} renk="#fff" />
      </div>
      <Kutu t={t} bas={K(1, "aldosterone")} y={690} ad="ALDOSTERONE" alt="the salt-holding hormone" renk={RENK.mercan} />
      <Not t={t} bas={K(1, "hold on to salt")} metin="“Hold on to salt”" x={CX} y={840} boyut={42} hiza="orta" agirlik={800} />
    </>
  );
};

export default S07;
