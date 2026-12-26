import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, RENK, SP, VurguRozet, Baslik, kameraYolu, kelimeZamani } from "../kutuphane";

// Ölçümden önce 30 dakika; yükseliş ~3 saat, ilk fincandan önce ölç
const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "Since") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket renk={RENK.lacivert} t={t} bas={K(1, "first cup")} capa={[180, 590]} konum={[240, 290]} metin="FIRST CUP" />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "American Heart")} metin="American Heart Association" />
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "no caffeine") - 0.2} bitis={gec} metin="BEFORE YOU MEASURE" x={1540} y={200} boyut={68} hiza="orta" />
      <Liste t={t} x={1360} y={290} boyut={40} aralik={90} genislik={500} isaret="carpi" ogeler={[
        { bas: K(0, "caffeine"), metin: "No caffeine", renk: RENK.mercan, bitis: gec },
        { bas: K(0, "smoking"), metin: "No smoking", renk: RENK.mercan, bitis: gec },
        { bas: K(0, "exercise"), metin: "No exercise", renk: RENK.mercan, bitis: gec },
      ]} />
      <VurguRozet t={t} bas={K(0, "30 minutes")} bitis={gec} vurgu="30 MIN" not="at least, before measuring" x={1540} y={600} />
      <VurguRozet t={t} bas={K(1, "about three hours")} vurgu="≈ 3 HOURS" not="the rise can last" x={1540} y={200} genislik={520} />
      <BaslikBlok t={t} bas={K(1, "measuring")} satirlar={s.meta.baslik!.satirlar} x={1540} y={520} boyut={96} hiza="orta" />
    </>
  );
};

export default S42;
