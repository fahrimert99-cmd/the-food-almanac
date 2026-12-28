// Sahne 1 — kanca: altı aylık deneme, üst tansiyon yaklaşık 10 puan düşük.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// statik Hap'ı kelime anında getirir
const ZamanliHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTrial = K(1, "six-month"), tOn = K(1, "about");
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 60, 1790])}>
        {/* görselin sert sağ kenarı kâğıda yumuşatılır */}
        <div style={{ position: "absolute", left: 960, top: 0, width: 190, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0%, ${kagit(1)} 66%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "blood pressure")} bitis={tOn - 0.2} capa={[830, 420]} konum={[960, 150]} metin="BLOOD PRESSURE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "ground flaxseed")} capa={[380, 660]} konum={[330, 915]} metin="GROUND FLAXSEED" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "blood pressure")} bitis={tTrial - 0.25} satirlar={["BLOOD PRESSURE", "RUNS HIGH?"]} x={1500} y={430} boyut={86} hiza="orta" />
      <Baslik t={t} bas={tTrial} bitis={tOn - 0.2} metin="SIX-MONTH TRIAL" x={1500} y={340} boyut={82} hiza="orta" renk={RENK.lacivert} />
      <ZamanliHap t={t} bas={K(1, "110 adults")} bitis={tOn - 0.2} x={1500} y={490} metin="110 ADULTS" renk={RENK.yesil} />
      <ZamanliHap t={t} bas={K(1, "narrowed")} bitis={tOn - 0.2} x={1500} y={600} metin="NARROWED LEG ARTERIES" renk={RENK.mercan} />
      <BaslikBlok t={t} bas={tOn} satirlar={b.satirlar} x={1500} y={390} boyut={122} hiza="orta" />
      <Not t={t} bas={K(1, "than placebo")} metin="than placebo" x={1500} y={620} boyut={48} hiza="orta" genislik={600} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={tTrial} />
    </>
  );
};

export default S01;
