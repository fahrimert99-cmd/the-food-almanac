// Sahne 7 — NIH: karışık ve vejetaryen beslenmede emilen demir payı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const veg = K(1, "vegetarian");
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Etiket t={t} bas={K(0, "seafood")} bitis={veg - 0.2} capa={[650, 700]} konum={[380, 885]} metin="SEAFOOD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "vitamin C")} bitis={veg - 0.2} capa={[730, 530]} konum={[900, 885]} metin="VITAMIN C" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "National")} />}
      <BaslikBlok t={t} bas={K(0, "absorb")} satirlar={s.meta.baslik!.satirlar} x={1860} y={180} boyut={96} hiza="sag" />
      <VurguRozet t={t} bas={K(0, "14")} vurgu="14–18%" not="mixed diets" x={390} y={130} genislik={430} boyut={100} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "5")} vurgu="5–12%" not="vegetarian diets" x={1670} y={370} genislik={360} boyut={100} renk={RENK.yesil} />
    </>
  );
};

export default S07;
