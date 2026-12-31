// Sahne 36 — kısa, küçük çalışmalar; sonlanım ve 70+ boşlukları.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t70 = K(2, "little research");
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 50, 1760])}>
        <Etiket t={t} bas={K(0, "twelve weeks")} capa={[1270, 330]} konum={[1600, 260]} renk={RENK.lacivert} metin="≈ 12 WEEKS" bitis={t70 - 0.3} />
        <Etiket t={t} bas={K(0, "few people")} capa={[1300, 700]} konum={[1600, 600]} renk={RENK.lacivert} metin="FEW PEOPLE" bitis={t70 - 0.3} />
        <Etiket t={t} bas={0.4} capa={[640, 560]} konum={[320, 700]} metin="CHIA" renk={RENK.yesil} bitis={K(1, "None") - 0.2} />
      </Kamera>
      <Baslik t={t} bas={K(1, "None showed")} metin="NOT SHOWN" x={60} y={250} boyut={84} renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "prevents")} renk={RENK.lacivert} metin="TO PREVENT" x={60} y={340} boyut={48} />
      <Liste t={t} x={60} y={420} aralik={96} boyut={34} isaret="carpi" genislik={460}
        ogeler={[
          { bas: K(1, "heart attacks"), metin: "Heart attacks", renk: RENK.mercan },
          { bas: K(1, "strokes"), metin: "Strokes", renk: RENK.mercan },
        ]} />
      <VurguRozet t={t} bas={K(2, "seventies")} vurgu="70+" not="seventies and beyond" x={1640} y={300} boyut={130} genislik={360} />
      <VurguRozet t={t} bas={t70} vurgu="LITTLE" not="research focused on them" x={1640} y={560} boyut={62} genislik={360}
        renk={RENK.koyuYesil} />
    </>
  );
};

export default S36;
