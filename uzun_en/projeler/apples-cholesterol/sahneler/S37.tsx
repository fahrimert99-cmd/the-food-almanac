// Sahne 37 — anket: ilk bakışta doktora daha az giden elma yiyenler.
import React from "react";
import { BaslikBlok, CubukGrafik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIlk = K(1, "At first");
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "small apple")} capa={[545, 535]} konum={[520, 260]} metin="ONE SMALL APPLE" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "9")} bitis={tIlk - 0.35} vurgu="≈ 9%" not="ate at least one small apple that day" x={1450} y={330} genislik={520} boyut={150} />
      <BaslikBlok t={t} bas={tIlk} satirlar={s.meta.baslik!.satirlar} x={1450} y={170} boyut={92} hiza="orta" />
      <Not t={t} bas={K(1, "visited a doctor")} metin="No more than one doctor visit that year" x={1450} y={340} boyut={32} hiza="orta" genislik={800} agirlik={800} />
      <CubukGrafik t={t} bas={K(1, "39") - 0.1} x={1130} y={540} w={640} h={300} maks={45}
        cubuklar={[
          { etiket: "APPLE EATERS", deger: 39, metin: "39%", renk: RENK.koyuYesil, bas: K(1, "39") - 0.1 },
          { etiket: "OTHERS", deger: 34, metin: "34%", renk: RENK.altin, bas: K(1, "34") - 0.1 },
        ]} />
    </>
  );
};

export default S37;
