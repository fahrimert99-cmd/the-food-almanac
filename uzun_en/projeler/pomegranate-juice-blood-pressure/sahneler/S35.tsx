// Sahne 35 — meyvenin kendisi: yarım fincan tane, kalori, şeker ve lif.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1790])}>
        <Etiket t={t} bas={K(0, "arils")} capa={[260, 540]} konum={[250, 190]} renk={RENK.altin} metin="½ CUP ARILS" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "Half a cup")} satirlar={s.meta.baslik!.satirlar} x={1430} y={180} boyut={120} hiza="orta" />
      <Not t={t} bas={K(0, "72")} metin="about 72 calories" x={1430} y={400} hiza="orta" genislik={700} boyut={44} agirlik={800} />
      <Not t={t} bas={K(0, "12")} metin="12 g of sugar" x={1430} y={465} hiza="orta" genislik={700} boyut={44} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "three and a half")} vurgu="3.5 g" not="fiber in half a cup" x={1430} y={570} genislik={440} boyut={140}
        renk={RENK.yesil} />
      <Not t={t} bas={K(1, "juice")} metin="Juice: almost no fiber" x={1430} y={850} hiza="orta" genislik={700} boyut={42}
        renk={RENK.mercan} agirlik={800} />
    </>
  );
};

export default S35;
