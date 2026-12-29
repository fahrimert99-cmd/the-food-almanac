// Sahne 36 — lif hedefi: her 1.000 kaloriye 14 g, 2.000 kalorilik günde 28 g.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Görseldeki kadranın bozuk rakamları: üstüne rakamsız, temiz bir kadran çizilir
const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <ellipse cx={549} cy={712} rx={153} ry={158} fill="#EEEBD8" stroke="#3A3120" strokeWidth={4} />
    <ellipse cx={549} cy={712} rx={136} ry={141} fill="none" stroke="#3A3120" strokeWidth={1.5} />
    {Array.from({ length: 60 }, (_, i) => {
      const a = (i * Math.PI) / 30, r = i % 5 ? 0.9 : 0.82;
      return <line key={i} x1={549 + Math.cos(a) * 136 * r} y1={712 + Math.sin(a) * 141 * r} x2={549 + Math.cos(a) * 136}
        y2={712 + Math.sin(a) * 141} stroke="#3A3120" strokeWidth={i % 5 ? 2 : 4} />;
    })}
    <line x1={549} y1={712} x2={507} y2={610} stroke="#9C3B30" strokeWidth={7} strokeLinecap="round" />
    <circle cx={549} cy={712} r={17} fill="#8A742F" stroke="#3A3120" strokeWidth={4} />
  </svg>
);

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t14 = K(0, "14 grams"), t2000 = K(1, "2,000"), t28 = K(1, "28 grams"), tYem = K(2, "once-forbidden");
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Kadran />
        <Etiket t={t} bas={tYem} metin="ONCE FORBIDDEN" capa={[720, 420]} konum={[960, 270]} renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "fiber target")} satirlar={b.satirlar} x={1480} y={200} boyut={130} hiza="orta" renkler={[RENK.koyuYesil]} />
      <VurguRozet t={t} bas={t14} vurgu="14 g" not="for every 1,000 calories" x={1480} y={310} genislik={480} boyut={100}
        renk={RENK.koyuYesil} bitis={t2000 - 0.2} />
      <Not t={t} bas={t2000} metin={b.not!} x={1480} y={330} hiza="orta" genislik={640} boyut={40} agirlik={800} />
      <VurguRozet t={t} bas={t28} vurgu={`≈ ${b.vurgu}`} x={1480} y={420} genislik={520} boyut={180} />
      <Not t={t} bas={tYem} metin="how some foods add up →" x={1480} y={760} hiza="orta" genislik={640} boyut={38} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S36;
