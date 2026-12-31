// Lif: 10 g, günlük değer 28 g çubuğunun yaklaşık üçte biri
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const a = eout(ilerle(t, K(1, "daily value"), 0.6));
  const p = eout(ilerle(t, K(1, "one ounce"), 1.0));
  const u = eout(ilerle(t, K(1, "a third"), 0.5));
  const x = 1100, w = 700, y = 700;
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "fiber")} capa={[380, 560]} konum={[330, 150]} metin="CHIA" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "fiber")} satirlar={b.satirlar} x={1450} y={190} boyut={130} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "ten grams")} vurgu={b.vurgu!} not="in that serving" x={1450} y={290} boyut={150} genislik={440} renk={RENK.yesil} />
      <div style={{ position: "absolute", left: x, top: y - 56, width: w, opacity: a, fontFamily: INTER, fontWeight: 800, fontSize: 28,
        color: RENK.lacivert, display: "flex", justifyContent: "space-between" }}>
        <span>FDA DAILY VALUE</span><span>28 g</span>
      </div>
      <div style={{ position: "absolute", left: x, top: y, width: w, height: 80, opacity: a, borderRadius: 18, border: `4px solid ${RENK.lacivert}`,
        background: "#FCF8EC", overflow: "hidden" }}>
        <div style={{ width: `${(10 / 28) * 100 * p}%`, height: "100%", background: RENK.yesil }} />
      </div>
      <div style={{ position: "absolute", left: x, top: y + 100, width: (w * 10) / 28, textAlign: "center", opacity: u, fontFamily: ANTON,
        fontSize: 64, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>≈ ⅓</div>
    </>
  );
};

export default S07;
