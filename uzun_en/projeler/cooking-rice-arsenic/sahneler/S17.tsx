// Sahne 17 — FDA: makarna gibi bol suda pişir, suyu dök: %40–60 azalma.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYaprak = K(2, "leaves");
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 30, 1790])}>
        <Etiket t={t} bas={K(1, "plenty of water")} bitis={K(2, "grains") - 0.3} capa={[330, 780]} konum={[1160, 860]} metin="PLENTY OF WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "grains")} capa={[640, 560]} konum={[1180, 790]} metin="GRAINS TUMBLE" renk={RENK.altin} />
        <Parcaciklar t={t} bas={tYaprak} kaynak={[560, 620]} hedef={[1010, 900]} adet={26} aralik={0.08} kavis={-160} boyut={8} tohum="s17" />
        <Etiket t={t} bas={K(2, "water you throw")} capa={[780, 900]} konum={[1260, 900]} metin="SOME ARSENIC LEAVES" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin="FDA" bas={K(0, "FDA")} />
      <BaslikBlok t={t} bas={K(1, "like pasta") - 0.2} satirlar={["COOK IT LIKE", "PASTA"]} x={1520} y={230} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "40 to 60")} vurgu="40–60%" not="less inorganic arsenic" x={1520} y={440} renk={RENK.koyuYesil} boyut={132} genislik={500} />
      <Not t={t} bas={K(1, "depending")} metin="depends on the type of rice" x={1520} y={680} boyut={32} hiza="orta" genislik={600} />
    </>
  );
};

export default S17;
