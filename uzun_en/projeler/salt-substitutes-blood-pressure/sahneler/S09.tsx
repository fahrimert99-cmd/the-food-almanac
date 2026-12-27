// Sahne 9 — kalabalık kiler rafı, ucunda tek tuzluk.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tNadir = K(0, "rare"), tAnaliz = K(1, "preliminary"), tOran = K(1, "2 and a half"), tYil = K(1, "up to 2020");
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [80, 45, 1750], [150, 70, 1660])}>
        <Etiket t={t} bas={K(0, "surprisingly")} capa={[1655, 605]} konum={[1560, 545]} renk={RENK.yesil} metin="SALT SUBSTITUTE" />
      </Kamera>
      <BaslikBlok t={t} bas={tNadir} satirlar={["SURPRISINGLY", "RARE"]} x={1850} y={180} boyut={84} hiza="sag" bitis={tAnaliz - 0.1} />
      <div style={{ opacity: sol(t, 1e9) }}>
        <BaslikBlok t={t} bas={tAnaliz} satirlar={["U.S. ADULTS"]} x={1850} y={170} boyut={72} hiza="sag" />
        <VurguRozet t={t} bas={tOran} vurgu="≈ 2.5%" not="of adults using them" x={1610} y={212} genislik={440} />
        <Not t={t} bas={tYil} metin="in the years up to 2020" x={1610} y={402} hiza="orta" genislik={440} boyut={28} />
      </div>
      <KaynakEtiketi t={t} bas={tAnaliz + 0.2} metin="Preliminary national survey analysis" />
    </>
  );
};

export default S09;
