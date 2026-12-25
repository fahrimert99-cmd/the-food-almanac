// Sahne 52 — büyük kaldıraçlar: sodyum, DASH, hareket; çay yalnızca küçük ek.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(2, "Think");
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1830])}>
        <Etiket t={t} bas={K(1, "DASH")} bitis={son} capa={[480, 560]} konum={[330, 290]} metin="DASH STYLE PLATE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "activity")} bitis={son} capa={[1110, 600]} konum={[1190, 410]} metin="MOVEMENT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "tea")} capa={[1350, 700]} konum={[1570, 900]} metin="ONE SMALL ADDITION" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "heart guideline")} />
      <Baslik t={t} bas={K(0, "bigger levers")} metin={s.meta.baslik!.satirlar[0]} x={1850} y={180} boyut={116} renk={RENK.koyuYesil} hiza="sag" />
      <VurguRozet t={t} bas={K(1, "2,300")} bitis={son} vurgu="<2,300 mg" not="SODIUM A DAY" x={1600} y={300} genislik={500} boyut={84} />
      <Liste t={t} x={760} y={130} aralik={66} boyut={34} isaret="onay" genislik={500} ogeler={[
        { bas: K(1, "less sodium"), metin: "Less sodium", bitis: son },
        { bas: K(1, "DASH"), metin: "DASH eating plan", bitis: son },
        { bas: K(1, "regular activity"), metin: "Regular activity", bitis: son },
      ]} />
      <Baslik t={t} bas={K(2, "never")} metin="NEVER A SUBSTITUTE" x={1850} y={350} boyut={72} renk={RENK.mercan} hiza="sag" />
    </>
  );
};

export default S52;
