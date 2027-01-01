// Sahne 15 — kesmeden önce yıka: bıçak dışarıdan içeriye taşır.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKabuk = K(0, "throw the skin away"), tBicak = K(1, "knife"), tKir = K(1, "dirt and bacteria");
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 30, 1790])}>
        <Etiket t={t} bas={tKabuk} metin="EVEN THE SKIN" capa={[760, 250]} konum={[1360, 520]} renk={RENK.altin} />
        <Etiket t={t} bas={tBicak} metin="KNIFE" capa={[790, 400]} konum={[1360, 660]} renk={RENK.lacivert} />
        <Parcaciklar t={t} bas={tKir} kaynak={[330, 330]} hedef={[620, 540]} kavis={-80} adet={34} yayilma={160} renk={RENK.mercan} tohum="s15" />
      </Kamera>
      <Baslik t={t} bas={K(0, "wash")} metin="WASH" x={1500} y={170} boyut={140} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "peel or cut")} metin="THEN CUT" x={1500} y={320} boyut={140} renk={RENK.koyuYesil} hiza="orta" />
      <AdimAkisi t={t} x={1545} y={820} boyut={28} numarali={false} adimlar={[
        { bas: K(1, "from the outside"), metin: "OUTSIDE", renk: RENK.mercan },
        { bas: K(1, "into the"), metin: "PART YOU EAT", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S15;
