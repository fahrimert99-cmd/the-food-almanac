// Sahne 53 — böbrek hastalığında potasyum
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAsk = K(2, "Ask your");
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "one medium kiwi")} capa={[640, 640]} konum={[230, 660]} metin="1 MEDIUM KIWI" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "The National")} />
      <Baslik t={t} bas={K(0, "kidney disease")} metin="KIDNEY DISEASE?" x={70} y={190} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "potassium")} metin="MIND POTASSIUM" x={70} y={295} boyut={68} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "higher potassium")} bitis={tAsk - 0.5} vurgu="HIGHER" not="potassium fruit" x={1620} y={250}
        genislik={400} boyut={100} />
      <Baslik t={t} bas={tAsk} metin="ASK YOUR" x={1620} y={230} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "kidney team")} metin="KIDNEY TEAM" x={1620} y={335} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "dietitian")} metin="OR DIETITIAN" x={1620} y={440} boyut={72} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S53;
