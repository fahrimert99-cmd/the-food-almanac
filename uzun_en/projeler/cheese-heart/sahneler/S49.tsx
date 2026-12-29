import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// AHA tavsiyesi: solda gıdalar etiketlenir, sağda başlık ve uyarı
const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const degis = K(1, "If you have") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(0, "low fat")} capa={[400, 570]} konum={[260, 170]} metin="LOW-FAT DAIRY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "unsaturated")} capa={[735, 500]} konum={[1030, 380]} bitis={degis} metin="UNSATURATED FATS" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket as string} bas={K(0, "American Heart")} />
      <BaslikBlok t={t} bas={K(0, "still advises")} satirlar={s.meta.baslik!.satirlar} x={1280} y={320} boyut={130} bitis={degis} />
      <Not t={t} bas={K(0, "fat free")} metin="Low-fat and fat-free dairy" x={1280} y={580} boyut={38} genislik={580} bitis={degis} />
      <Not t={t} bas={K(0, "choosing")} metin="Unsaturated over saturated fats" x={1280} y={660} boyut={34} genislik={620} bitis={degis} />
      <Liste t={t} x={1210} y={360} aralik={110} boyut={44} isaret="nokta" genislik={660} ogeler={[
        { bas: K(1, "high LDL"), metin: "High LDL", renk: RENK.mercan },
        { bas: K(1, "heart disease"), metin: "Heart disease", renk: RENK.mercan },
      ]} />
      <BaslikBlok t={t} bas={K(1, "more cautious")} satirlar={["THE MORE", "CAUTIOUS PATH"]} x={1210} y={660} boyut={90} />
    </>
  );
};
export default S49;
