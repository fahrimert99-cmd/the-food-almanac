// Sahne 39: BfR'nin daha sıkı tavsiyesi (yazılar sağda)
import React from "react";
import { ANTON, BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani,
  sol } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIt = K(2, "It allows");
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        {/* kopuk zincir parçası kâğıt rengiyle örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="722,362 744,378 700,452 684,468 668,458 690,412" fill={kagit(1)} />
          <ellipse cx={686} cy={464} rx={15} ry={13} fill={kagit(1)} />
        </svg>
        <Etiket t={t} bas={K(1, "cheese")} bitis={tIt - 0.2} capa={[690, 745]} konum={[1010, 870]} metin="CHEESE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "fruit")} bitis={tIt - 0.2} capa={[755, 680]} konum={[1020, 620]} metin="FRUIT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "bread")} bitis={tIt - 0.2} capa={[830, 765]} konum={[1060, 730]} metin="BREAD" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin="BfR · Germany" bas={K(1, "federal")} y={110} />
      <Not t={t} bas={K(0, "draws the line")} bitis={K(1, "stricter") - 0.3} metin="Not every authority draws the same line" x={1500} y={330} boyut={46} agirlik={800} hiza="orta" genislik={640} />
      <BaslikBlok t={t} bas={K(1, "stricter")} satirlar={s.meta.baslik!.satirlar} x={1500} y={230} boyut={124} hiza="orta" />
      <Not t={t} bas={K(1, "throwing out")} bitis={tIt - 0.2} metin={s.meta.baslik!.not!} x={1500} y={500} boyut={42} hiza="orta" genislik={700} />
      <div style={{ position: "absolute", left: 1220, top: 500, fontFamily: ANTON, fontSize: 48, color: RENK.koyuYesil,
        opacity: eout(ilerle(t, tIt, 0.4)) * sol(t, 1e9) }}>GENEROUS TRIM ONLY FOR:</div>
      <Liste t={t} x={1220} y={600} boyut={42} isaret="onay" ogeler={[
        { bas: K(2, "air-dried"), metin: "Air-dried sausage" },
        { bas: K(2, "whole ham"), metin: "Whole ham" },
      ]} />
    </>
  );
};

export default S39;
