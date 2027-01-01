// Sahne 29 — kalsiyum etkisi küçük; asıl zarar sütün yerini alması
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKemik = K(0, "any harm");
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1760])}>
        <Etiket t={t} bas={K(0, "these drinks")} capa={[840, 640]} konum={[960, 420]} metin="THESE DRINKS" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(0, "milk")} capa={[430, 520]} konum={[790, 250]} metin="MILK" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "tiny")} bitis={K(0, "crowding") - 0.45} vurgu="TINY" not="net effect on calcium" x={1500} y={330} genislik={480} boyut={130} renk={RENK.yesil} />
      <Not t={t} bas={tKemik} metin="Any harm to bones likely comes mainly from" x={1500} y={140} hiza="orta" genislik={600} boyut={38} />
      <BaslikBlok t={t} bas={K(0, "crowding")} satirlar={["CROWDING", "OUT MILK"]} x={1500} y={380} boyut={124} hiza="orta" />
    </>
  );
};

export default S29;
