// Sahne 27 — günde 50 g işlenmiş et: risk yaklaşık %18 daha yüksek.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Kadrandaki anlamsız rakamlar: rakam halkası kadran rengiyle örtülür, ibre yeniden çizilir.
const yay = (r: number, a0: number, a1: number) => {
  const p = (a: number) => `${526 + r * Math.cos((a * Math.PI) / 180)},${687 + r * Math.sin((a * Math.PI) / 180)}`;
  return `M${p(a0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}`;
};

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAjans = K(0, "The agency"), t50 = K(0, "50 grams"), tOns = K(0, "a little under"), tRisk = K(0, "colorectal"), t18 = K(0, "18 percent");
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [40, 55, 1770])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={yay(75, 148, 342)} fill="none" stroke="#ECEBD8" strokeWidth={30} />
          <line x1={526} y1={687} x2={518} y2={606} stroke="#A0705A" strokeWidth={7} strokeLinecap="round" />
          <circle cx={526} cy={687} r={9} fill="#55524C" />
        </svg>
        <Etiket t={t} bas={tAjans + 0.6} capa={[640, 350]} konum={[780, 210]} metin="PROCESSED MEAT" renk={RENK.mercan} boyut={30} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={t50} metin="50 G A DAY" x={1480} y={270} boyut={132} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={tOns} metin="a little under 2 ounces" x={1480} y={370} hiza="orta" genislik={700} boyut={40} />
      <Baslik t={t} bas={tRisk} metin="COLORECTAL CANCER RISK" x={1480} y={490} boyut={56} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={t18} vurgu="≈ 18%" not="higher, each 50 g a day" x={1480} y={560} genislik={520} boyut={150} renk={RENK.mercan} />
    </>
  );
};

export default S27;
