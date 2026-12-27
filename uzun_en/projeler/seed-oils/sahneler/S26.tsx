// Sahne 26
import React from "react";
import { AdimAkisi, Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [20, 30, 1820], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "corn oil")} capa={[745, 640]} konum={[1010, 330]} metin="CORN OIL" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "recovered")} capa={[340, 330]} konum={[610, 120 + 40]} metin="RECOVERED DATA" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "1968") - 0.1} metin={s.meta.baslik!.satirlar[0]} x={1510} y={240} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "Minnesota")} bitis={b1} metin="Minnesota Coronary Experiment" x={1510} y={340} hiza="orta" genislik={700} boyut={36} />
      <AdimAkisi t={t} x={1510} y={520} boyut={28} numarali={false} adimlar={[
        { bas: K(0, "saturated fat"), metin: "SATURATED FAT", renk: RENK.mercan },
        { bas: K(0, "corn oil"), metin: "CORN OIL", renk: RENK.altin },
      ]} />
      <Not t={t} bas={K(0, "margarine") - 0.3} metin="+ corn oil margarine" x={1510} y={580} hiza="orta" genislik={700} boyut={32} bitis={b1} />
      <Not t={t} bas={K(1, "Decades later")} metin={s.meta.baslik!.not!} x={1510} y={340} hiza="orta" genislik={720} boyut={32} />
      <VurguRozet t={t} bas={K(1, "9,400") - 0.1} vurgu="≈ 9,400" not="women and men, aged 20 to 97" x={1510} y={650} genislik={600} boyut={120} />
      <KaynakEtiketi t={t} bas={K(1, "researchers")} metin={s.meta.etiket!} />
    </>
  );
};

export default S26;
