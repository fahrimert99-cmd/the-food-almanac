// Sahne 34 — kurutulmuş hurma: indeks orta/düşük ama 2 ons'ta yük ~25; sağ boş alanda başlık ve rozet.
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "moderate"), 0.5);
  const [s2, a2] = pop(t, K(1, "two ounces"), 0.5);
  const hap = (renk: string): React.CSSProperties => ({ position: "absolute", left: 1520, whiteSpace: "nowrap", background: RENK.kagitAcik,
    border: `3px solid ${renk}`, borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.murekkep });
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1800])}>
        <Etiket t={t} bas={K(1, "Dates")} capa={[520, 430]} konum={[300, 230]} metin="DATES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "concentrated")} capa={[640, 570]} konum={[1000, 900]} metin="CONCENTRATED SUGAR" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Dried fruit")} satirlar={s.meta.baslik!.satirlar} x={1520} y={200} boyut={100} hiza="orta" />
      <div style={{ ...hap(RENK.yesil), top: 290, opacity: al, transform: `translateX(-50%) scale(${sc})` }}>INDEX: MODERATE OR LOWER</div>
      <div style={{ ...hap(RENK.altin), top: 390, opacity: a2, transform: `translateX(-50%) scale(${s2})` }}>2 OUNCES</div>
      <VurguRozet t={t} bas={K(1, "25")} vurgu={"≈ " + s.meta.baslik!.vurgu} not={s.meta.baslik!.not} x={1520} y={490} boyut={150} genislik={440} renk={RENK.mercan} />
    </>
  );
};

export default S34;
