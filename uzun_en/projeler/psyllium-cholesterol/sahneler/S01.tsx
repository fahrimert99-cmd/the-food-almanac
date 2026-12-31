import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const m = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(1, "psyllium")} capa={[790, 770]} konum={[1110, 880]} metin="PSYLLIUM" renk={RENK.altin} />
      </Kamera>
      {/* açılış sorusu */}
      <Baslik t={t} bas={K(0, "LDL cholesterol")} bitis={c[1].bas - 0.2} metin="YOUR LDL" x={1360} y={380} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "runs high")} bitis={c[1].bas - 0.2} metin="RUNS HIGH?" x={1360} y={520} boyut={120} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(0, "number")} bitis={c[1].bas - 0.2} metin="A number to know" x={1360} y={650} boyut={40} hiza="orta" renk={RENK.koyuYesil} font="inter" agirlik={800} />

      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "28 trials")} />
      <Baslik t={t} bas={K(1, "10 grams")} metin={m.satirlar[0]} x={1360} y={210} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "a day")} metin={m.satirlar[1]} x={1360} y={325} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "13")} vurgu={m.vurgu!} not="mg/dL lower LDL, on average" x={1360} y={430} genislik={540} boyut={170} />
      <Baslik t={t} bas={K(1, "28 trials")} metin="ACROSS 28 TRIALS" x={1360} y={780} boyut={46} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S01;
