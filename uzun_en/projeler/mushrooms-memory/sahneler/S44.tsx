// Sahne 44 — mantar mı, misel mi?
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 40, 1860], [30, 90, 1760])}>
        <Etiket t={t} bas={K(0, "bottle")} bitis={K(1, "mycelium") - 0.2} capa={[300, 300]} konum={[780, 240]} metin="THE BOTTLE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "mycelium")} capa={[470, 530]} konum={[830, 410]} metin="MYCELIUM" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "not from the mushroom")} capa={[780, 700]} konum={[1010, 560]} metin="THE MUSHROOM" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(1, "Some products")} satirlar={["MUSHROOM OR", "MYCELIUM?"]} x={1860} y={260} boyut={108} hiza="sag" />
      <Not t={t} bas={K(1, "fine threads")} metin="mycelium: those fine threads" x={1860} y={460} boyut={38} hiza="sag" />
      <Not t={t} bas={K(1, "not from the mushroom") + 0.5} metin="not the mushroom itself" x={1860} y={530} boyut={38} hiza="sag"
        renk={RENK.mercan} agirlik={800} />
    </>
  );
};

export default S44;
