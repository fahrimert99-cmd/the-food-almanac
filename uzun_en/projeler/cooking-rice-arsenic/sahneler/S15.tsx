// Sahne 15 — az suyla pişirme: su tamamen çekiliyor, arsenik azalmıyor.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, eout, ilerle } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, 0, 0.3));
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [30, 40, 1790])}>
        {/* ölçü kabındaki bozuk yazılar cam rengiyle örtülür, sade çizgiler çizilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a >= 0 ? 1 : 0 }}>
          <path d="M 879 668 Q 965 692 1052 668 L 1045 815 Q 1040 832 965 834 Q 892 832 887 815 Z" fill="#ECEBE6" />
          <path d="M 955 626 L 992 626 L 992 660 L 955 660 Z" fill="#E4E3DF" />
          <path d="M 900 690 L 897 805" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
          {[705, 735, 765, 795].map((y) => <line key={y} x1={1000} x2={1035} y1={y} y2={y} stroke="#4a4a4a" strokeWidth={3} />)}
        </svg>
        <Etiket t={t} bas={K(0, "two and")} capa={[965, 760]} konum={[1050, 905]} metin="2½ CUPS WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "per cup of rice")} capa={[430, 450]} konum={[330, 175]} metin="1 CUP RICE" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "Aberdeen")} metin="THE ABERDEEN TEAM" x={1540} y={150} boyut={30} agirlik={800} renk={RENK.altin} hiza="orta" genislik={600} />
      <BaslikBlok t={t} bas={K(0, "little water")} satirlar={["ABSORBED", "WATER"]} x={1540} y={260} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "no arsenic")} vurgu="0" not="arsenic removed" x={1540} y={460} renk={RENK.mercan} boyut={150} genislik={400} />
      <Liste t={t} x={1320} y={755} aralik={82} boyut={34} isaret="nokta" genislik={560} ogeler={[
        { bas: K(2, "package directions"), metin: "Package directions", renk: RENK.altin },
        { bas: K(2, "rice cooker"), metin: "Rice cooker", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S15;
