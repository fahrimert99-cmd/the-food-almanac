// Sahne 43 — FDA uyarısı: kanıtsız Alzheimer iddiaları.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 30, 1880], [40, 70, 1760])}>
        <Etiket t={t} bas={K(0, "products")} capa={[530, 340]} konum={[700, 205]} metin="PRODUCTS" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "warned")} metin="BIG CLAIMS" x={1150} y={250} boyut={130} renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "warned") + 0.4} metin="the FDA has issued warnings" x={1154} y={340} boyut={36} />
      <Liste t={t} x={1154} y={440} aralik={96} boyut={42} isaret="nokta" genislik={700} ogeler={[
        { bas: K(0, "sold as supplements"), metin: "Sold as supplements", renk: RENK.altin },
        { bas: K(0, "prevent"), metin: "Claim to prevent", renk: RENK.mercan },
        { bas: K(0, "treat"), metin: "or treat Alzheimer's", renk: RENK.mercan },
      ]} />
      <VurguRozet t={t} bas={K(0, "without proof")} vurgu="NO PROOF" x={1430} y={760} renk={RENK.mercan} genislik={460} boyut={90} />
    </>
  );
};

export default S43;
