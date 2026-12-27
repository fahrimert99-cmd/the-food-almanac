// Sahne 5 — işlenmemiş kırmızı et: sığır, domuz, kuzu; kesilmiş ya da kıyılmış.
import React from "react";
import { BaslikBlok, Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAd = K(1, "unprocessed");
  const tOrnek = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1850])}>
        {/* sağdaki anlamsız ince çubuk kâğıt rengiyle örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs><filter id="yama05"><feGaussianBlur stdDeviation="3" /></filter></defs>
          <polygon points="1115,420 1121,405 1218,322 1275,338 1262,392 1140,474 1121,462" fill="#F9F9F3" filter="url(#yama05)" />
        </svg>
        <Etiket t={t} bas={K(1, "cut")} bitis={tOrnek - 0.3} capa={[420, 300]} konum={[300, 150]} metin="CUT" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "ground")} bitis={tOrnek - 0.3} capa={[350, 640]} konum={[330, 930]} metin="GROUND" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(2, "steak")} capa={[420, 300]} konum={[300, 150]} metin="STEAK" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(2, "pork chop")} capa={[950, 500]} konum={[1050, 150]} metin="PORK CHOP" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(2, "ground beef")} capa={[350, 640]} konum={[390, 920]} metin="GROUND BEEF" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Red meat")} bitis={tAd - 0.35} metin="RED MEAT" x={1400} y={300} boyut={100} renk={RENK.lacivert} />
      <Liste t={t} x={1410} y={410} isaret="nokta" boyut={48} aralik={96} genislik={440} ogeler={[
        { bas: K(0, "beef"), metin: "BEEF", bitis: tAd - 0.35 },
        { bas: K(0, "pork"), metin: "PORK", bitis: tAd - 0.35 },
        { bas: K(0, "lamb"), metin: "LAMB", bitis: tAd - 0.35 },
      ]} />
      <BaslikBlok t={t} bas={tAd} satirlar={s.meta.baslik?.satirlar ?? []} x={1860} y={430} boyut={104} hiza="sag" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={tAd + 0.35} metin={s.meta.baslik?.not ?? ""} x={1860} y={510} hiza="sag" genislik={520} boyut={40} />
    </>
  );
};

export default S05;
