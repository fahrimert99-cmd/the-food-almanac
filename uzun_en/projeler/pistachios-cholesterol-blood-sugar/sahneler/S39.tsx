// Sahne 39 — iki dönem: 12 hafta antep fıstığı, 12 hafta küçük karbonhidrat atıştırması.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const kartlar = [
    { bas: K(0, "12 weeks"), metin: "PISTACHIOS", renk: RENK.yesil, y: 590 },
    { bas: K(1, "another 12 weeks"), metin: "CARB SNACK", renk: RENK.altin, y: 740 },
  ];
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "unsalted pistachios")} capa={[540, 600]} konum={[900, 370]} metin="UNSALTED" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "carbohydrate snack")} capa={[780, 740]} konum={[900, 540]} metin="SMALL CARB SNACK" renk={RENK.altin} boyut={28} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1500} y={200} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "about 2 ounces")} vurgu={b.vurgu!} not="at night" x={1500} y={300} genislik={340} />
      {kartlar.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.5);
        return (
          <div key={k.metin} style={{ position: "absolute", left: 1230, top: k.y, width: 540, height: 126, opacity: al,
            transform: `scale(${sc})`, display: "flex", alignItems: "center", gap: 24, background: "#FCF8EC", borderRadius: 24,
            border: `4px solid ${k.renk}`, boxShadow: "0 10px 26px rgba(48,40,34,0.18)", paddingLeft: 28, boxSizing: "border-box" }}>
            <span style={{ fontFamily: ANTON, fontSize: 58, color: k.renk, whiteSpace: "nowrap" }}>12 WK</span>
            <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>{k.metin}</span>
          </div>
        );
      })}
    </>
  );
};

export default S39;
