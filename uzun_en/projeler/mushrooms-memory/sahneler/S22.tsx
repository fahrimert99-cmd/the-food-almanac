import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Gözlem, deney değil; ama alışkanlık önce kaydedildi
const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAma = K(1, "But because");
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(1, "eating habits")} metin="EATING HABITS" capa={[1610, 545]} konum={[1640, 340]} renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "observation")} metin="STILL OBSERVATION" x={960} y={180} boyut={96} hiza="orta" bitis={tAma - 0.1} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "not an experiment")} metin="NOT AN EXPERIMENT" x={960} y={280} boyut={60} hiza="orta"
        renk={RENK.mercan} bitis={tAma - 0.1} />
      <AdimAkisi t={t} x={960} y={170} boyut={34} adimlar={[
        { bas: K(1, "recorded first"), metin: "HABITS RECORDED FIRST", renk: RENK.koyuYesil },
        { bas: K(1, "result"), metin: "RESULT CAME LATER", renk: RENK.altin },
      ]} />
      <Baslik t={t} bas={K(1, "harder")} metin="HARDER TO BLAME ON FORGETTING ALONE" x={960} y={890} boyut={54} hiza="orta"
        renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};
export default S22;
