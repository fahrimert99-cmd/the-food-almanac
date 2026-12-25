// Sahne 1 — kanca: kase yoğurt, sağ panelde 190.000 kişi ve –%18.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPanel = K(1, "more than");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Etiket t={t} bas={K(0, "yogurt")} capa={[620, 560]} konum={[240, 370]} metin="YOGURT" renk={RENK.altin} boyut={34} />
      </Kamera>
      <Panel a={eout(ilerle(t, tPanel - 0.35, 0.6))} genislik={760} />
      <Baslik t={t} bas={tPanel} metin="MORE THAN" x={1600} y={160} boyut={30} hiza="orta" renk={RENK.altin} font="inter" aralik={6} />
      <Baslik t={t} bas={K(1, "190,000")} metin="190,000" x={1600} y={270} boyut={150} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "adults")} metin="ADULTS" x={1600} y={390} boyut={70} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "each daily serving")} metin="EACH DAILY SERVING" x={1600} y={520} boyut={30} hiza="orta" renk={RENK.lacivert} font="inter" aralik={3} />
      <VurguRozet t={t} bas={K(1, "18 percent")} vurgu="–18%" not="linked to lower type 2 diabetes risk" x={1600} y={580} genislik={480} boyut={150} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "In studies")} />
    </>
  );
};

export default S01;
