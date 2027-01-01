import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, Not } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  const t1 = c[1].bas;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {/* görselin sağındaki keskin kenar kâğıt geçişiyle örtülür */}
        <div style={{ position: "absolute", left: 930, top: -20, width: 1010, height: 1120,
          background: `linear-gradient(to right, transparent 0px, ${RENK.kagit} 148px, ${RENK.kagit} 100%)` }} />
        {/* dambıldaki anlamsız işaret */}
        <div style={{ position: "absolute", left: 572, top: 838, width: 56, height: 68,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #8b887d 0%, #8b887d 68%, rgba(139,136,125,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "shake")} bitis={t1 - 0.2} capa={[560, 400]} konum={[900, 250]} metin="PROTEIN SHAKE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "whey")} capa={[540, 370]} konum={[230, 220]} metin="WHEY" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "strength training")} capa={[860, 760]} konum={[1090, 900]} metin="STRENGTH TRAINING" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "know this")} bitis={t1 - 0.2} metin="KNOW THIS." x={1500} y={480} boyut={124} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "30 studies")} metin={b.satirlar[0]} x={1510} y={300} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "over 60")} metin={b.not!} x={1510} y={395} boyut={38} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(1, "improved")} vurgu="LEG STRENGTH" not="improved with whey + training" x={1510} y={520} genislik={600} boyut={84} renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "review")} metin={s.meta.etiket} />}
    </>
  );
};

export default S01;
