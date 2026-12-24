// Sahne 32 — doz: yaklaşık 154 lb için günde ~10 g.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, Not, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; metin: string; x: number; y: number }> = ({ t, bas, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.altin} boyut={24} />
    </div>
  );
};

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOn = K(1, "ten grams");
  const p = eout(ilerle(t, tOn - 0.1, 1.2));
  const aci = -120 + 165 * p; // ibre (sayısız, temsili)
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1810])}>
        {/* bozuk kadran yazıları temiz kadranla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={790} cy={757} r={154} fill="#F4F0E4" stroke="#4A4540" strokeWidth={4} />
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i * Math.PI) / 18, r = i % 3 ? 132 : 118;
            return <line key={i} x1={790 + r * Math.sin(a)} y1={757 - r * Math.cos(a)} x2={790 + 144 * Math.sin(a)}
              y2={757 - 144 * Math.cos(a)} stroke="#4A4540" strokeWidth={i % 3 ? 2.5 : 5} />;
          })}
          <line x1={790} y1={757} x2={790 + 108 * Math.sin((aci * Math.PI) / 180)} y2={757 - 108 * Math.cos((aci * Math.PI) / 180)}
            stroke="#2A2622" strokeWidth={9} strokeLinecap="round" />
          <circle cx={790} cy={757} r={17} fill="#6B6660" stroke="#2A2622" strokeWidth={4} />
        </svg>
        <Etiket t={t} bas={K(0, "dose") + 0.2} metin="CREATINE" capa={[690, 310]} konum={[960, 270]} renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "dose")} metin="DOSE MATTERS" x={960} y={135} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <Cip t={t} bas={K(1, "154")} metin="≈ 154 LB PERSON" x={1712} y={325} />
      <VurguRozet t={t} bas={tOn} vurgu="≈10 g" not="A DAY" x={1712} y={400} genislik={336} boyut={120} />
      <Not t={t} bas={K(1, "more than")} metin="More than most people take" x={1712} y={650} hiza="orta" genislik={330} boyut={34} agirlik={800} />
      <Cip t={t} bas={K(2, "come back")} metin="MORE ON DOSE SOON" x={1696} y={825} />
    </>
  );
};

export default S32;
