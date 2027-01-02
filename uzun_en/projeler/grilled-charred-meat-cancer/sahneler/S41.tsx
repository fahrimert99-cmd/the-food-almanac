import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tAlev = K(0, "flame"), tSicak = K(1, "hotter side"), tSerin = K(1, "cooler side"), tBitir = K(1, "finish the meat");
  const tSinir = K(2, "limiting contact"), tAcik = K(2, "open flame"), tMetal = K(2, "very hot metal");
  const ok = eout(ilerle(t, tBitir, 0.9));
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1800])}>
        <Etiket t={t} bas={tAlev} bitis={tSicak - 0.2} capa={[450, 330]} konum={[850, 170]} metin="LOWER THE FLAME" renk={RENK.mercan} />
        <Etiket t={t} bas={tSicak} capa={[450, 380]} konum={[300, 160]} metin="HOTTER SIDE" renk={RENK.mercan} />
        <Etiket t={t} bas={tSerin} capa={[980, 590]} konum={[1020, 190]} metin="COOLER SIDE" renk={RENK.yesil} />
        {/* alevden uzağa taşıma oku */}
        {ok > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M 500 790 Q 780 900 1060 740" fill="none" stroke={RENK.kagitAcik} strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ok} />
            <path d="M 500 790 Q 780 900 1060 740" fill="none" stroke={RENK.koyuYesil} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ok} />
            {ok > 0.95 && <path d="M 996 736 L 1062 739 L 1038 800" fill="none" stroke={RENK.koyuYesil} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />}
          </svg>
        )}
      </Kamera>
      <BaslikBlok t={t} bas={tSicak - 0.3} satirlar={b.satirlar} x={1570} y={290} boyut={130} hiza="orta" />
      <Not t={t} bas={tBitir} metin={b.not!} x={1570} y={380} hiza="orta" genislik={600} boyut={36} />
      <Not t={t} bas={tSinir} metin="LIMIT CONTACT WITH" x={1310} y={540} boyut={34} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1310} y={610} isaret="carpi" boyut={40} ogeler={[
        { bas: tAcik, metin: "OPEN FLAME", renk: RENK.mercan },
        { bas: tMetal, metin: "VERY HOT METAL", renk: RENK.mercan },
      ]} genislik={560} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(2, "institute")} y={990 - 140} />
    </>
  );
};

export default S41;
