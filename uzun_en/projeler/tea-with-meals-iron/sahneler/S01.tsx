// Sahne 1 — açılış: çay + öğle yemeği, tek çalışmada –%62.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(0, "tea")} capa={[440, 340]} konum={[760, 210]} metin="TEA" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "hamburger meal")} capa={[780, 500]} konum={[970, 340]} metin="HAMBURGER MEAL" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "lunch") - 0.2} satirlar={b.satirlar} x={1520} y={260} boyut={130} hiza="orta" />
      <Not t={t} bas={K(1, "plant-type iron")} metin="PLANT-TYPE IRON" x={1520} y={500} hiza="orta" genislik={600} boyut={36} agirlik={800} renk={RENK.altin} />
      <VurguRozet t={t} bas={K(1, "62")} vurgu={b.vurgu!} not={b.not} x={1520} y={600} genislik={520} boyut={150} renk={RENK.mercan} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "one study")} />}
    </>
  );
};

export default S01;
