import React from "react";
import { BaslikBlok, GorselKart, Hap, Ikon, RENK, SP, kelimeZamani, pop, sol } from "../kutuphane";

// Ekran koordinatında yaylanarak gelen hap (merkez x,y)
const PopHap: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, x, y, metin, renk = RENK.yesil, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Sahne 32 — iki beslenme düzeni yan yana; ardından "finansman" uyarısı.
const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYakala = K(1, "catch");
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }} />
      <GorselKart t={t} bas={0.1} gorsel="tam/32" kirp={[90, 110, 950, 960]} x={500} y={580} w={620} h={520} aci={-1.5} etiket="BEEF DIET" />
      <GorselKart t={t} bas={K(0, "DASH") - 0.2} gorsel="tam/31" kirp={[400, 150, 920, 520]} x={1420} y={580} w={620} h={520} aci={1.5}
        etiket="DASH PLAN" />
      <PopHap t={t} bas={K(0, "same")} x={960} y={170} metin="ABOUT THE SAME LDL RESULT" boyut={36} bitis={tYakala - 0.2} />
      <PopHap t={t} bas={K(0, "much less beef")} x={1420} y={270} metin="MUCH LESS BEEF" renk={RENK.mercan}
        bitis={K(1, "beef industry") - 0.3} />
      <BaslikBlok t={t} bas={tYakala} satirlar={[s.meta.baslik!.satirlar.join(" ")]} x={960} y={130} boyut={110} hiza="orta"
        renkler={[RENK.koyuYesil]} />
      <PopHap t={t} bas={K(1, "low in saturated")} x={500} y={820} metin="LOW SATURATED FAT" renk={RENK.altin} />
      <PopHap t={t} bas={K(1, "saturated") + 0.3} x={1420} y={820} metin="LOW SATURATED FAT" renk={RENK.altin} />
      <Ikon t={t} bas={K(1, "beef industry")} ad="uyari" x={560} y={228} boyut={70} zemin={RENK.mercan} />
      <PopHap t={t} bas={K(1, "beef industry") + 0.1} x={992} y={228} metin="BEEF INDUSTRY HELPED FUND IT" renk={RENK.mercan} boyut={34} />
    </>
  );
};

export default S32;
