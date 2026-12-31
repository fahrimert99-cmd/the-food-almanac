// Sahne 31 — kahverengi ve beyaz pirinçte ortalama inorganik arsenik (çubuk grafik).
import React from "react";
import { BaslikBlok, CubukGrafik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b154 = K(0, "154"), b92 = K(0, "92");
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "brown rice")} metin="BROWN RICE" renk={RENK.altin} capa={[420, 450]} konum={[300, 220]} />
        <Etiket t={t} bas={K(0, "white")} metin="WHITE RICE" renk={RENK.lacivert} capa={[640, 690]} konum={[1060, 850]} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={0.4} satirlar={s.meta.baslik?.satirlar ?? []} x={1530} y={170} boyut={84} hiza="orta" />
      <Not t={t} bas={K(0, "inorganic arsenic")} metin="Average inorganic arsenic" x={1530} y={325} hiza="orta" genislik={600} boyut={30} />
      <CubukGrafik t={t} bas={b154} x={1240} y={500} w={580} h={330} maks={210} birimEtiketi={s.meta.baslik?.not}
        cubuklar={[
          { etiket: "BROWN", deger: 154, metin: "154", renk: RENK.altin, bas: b154 },
          { etiket: "WHITE", deger: 92, metin: "92", renk: RENK.lacivert, bas: b92 },
        ]} />
      <Not t={t} bas={K(1, "averages")} metin="Averages: any bag can differ" x={1530} y={900} hiza="orta" genislik={640} boyut={32} agirlik={800} />
    </>
  );
};

export default S31;
