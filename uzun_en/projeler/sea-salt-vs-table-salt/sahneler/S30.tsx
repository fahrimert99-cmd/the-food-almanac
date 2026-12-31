import React from "react";
import { BaslikBlok, CubukGrafik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCod = K(1, "146"), tSut = K(1, "84");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1810])}>
        <Etiket t={t} bas={K(1, "baked cod")} capa={[380, 690]} konum={[210, 900]} metin="BAKED COD" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "nonfat milk")} capa={[470, 190]} konum={[180, 170]} metin="MILK" renk={RENK.koyuYesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin="NIH Office of Dietary Supplements" bas={K(1, "government figures")} y={36} />
      <BaslikBlok t={t} bas={K(0, "Food can")} satirlar={["IODINE", "FROM FOOD"]} x={1470} y={180} boyut={100} hiza="orta" />
      <CubukGrafik t={t} bas={K(1, "three ounces")} x={1120} y={570} w={700} h={290} maks={200} birimEtiketi="iodine, micrograms"
        cubuklar={[
          { etiket: "3 OZ BAKED COD", deger: 146, metin: "146", renk: RENK.koyuYesil, bas: tCod - 0.5 },
          { etiket: "1 CUP NONFAT MILK", deger: 84, metin: "84", renk: RENK.yesil, bas: tSut - 0.75 },
        ]} />
    </>
  );
};

export default S30;
