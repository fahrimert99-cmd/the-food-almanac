// Sahne 42 — nemli yemeğe karıştır; jel buzdolabında.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const koyu = K(0, "let it sit");
  const nemli = K(1, "Moist food");
  const jel = K(2, "Plain chia gel");
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 34, 1820])}>
        <Etiket t={t} bas={K(0, "oatmeal")} bitis={jel - 0.2} capa={[430, 520]} konum={[230, 250]} metin="OATMEAL" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "yogurt")} bitis={jel - 0.2} capa={[1500, 520]} konum={[1700, 250]} metin="YOGURT" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "mix a spoonful")} bitis={koyu - 0.1} metin="MIX IN A SPOONFUL" x={960} y={130} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={koyu} bitis={nemli - 0.1} metin="LET IT THICKEN" x={960} y={130} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={nemli} bitis={jel - 0.5} metin="MOIST FOOD HELPS" x={960} y={130} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 960, top: 905, transform: "translate(-50%,-50%)", opacity: eout(ilerle(t, K(0, "or soup"), 0.4)) * sol(t, jel - 0.2) }}>
        <Hap metin="OR SOUP" renk={RENK.altin} />
      </div>
      <AdimAkisi t={t} x={960} y={130} boyut={34} numarali={false} adimlar={[
        { bas: jel, metin: "PLAIN CHIA + WATER", renk: RENK.yesil },
        { bas: K(2, "refrigerator"), metin: "REFRIGERATE", renk: RENK.lacivert },
        { bas: K(2, "up to a week"), metin: "UP TO 1 WEEK", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S42;
