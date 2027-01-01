// Sahne 1 — açılış: sirke mi, musluk suyu mu?
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 10, 1880], [0, 55, 1760])}>
        {/* görselin sağındaki düz bant ve sert kenar kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 1164, top: 0, width: 760, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 135px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "salad greens")} bitis={K(1, "2006") - 0.3} capa={[300, 420]} konum={[250, 150]} metin="SALAD GREENS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "vinegar")} capa={[1070, 820]} konum={[1420, 820]} metin="VINEGAR" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "cold tap water")} capa={[330, 760]} konum={[200, 900]} metin="TAP WATER" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "surprise")} bitis={K(1, "In a") + 0.1} metin="A SURPRISE" x={1860} y={340} boyut={92} hiza="sag" renk={RENK.altin} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(1, "2006")} />}
      <Baslik t={t} bas={K(1, "vinegar")} metin={m.baslik!.satirlar[0]} x={1860} y={290} boyut={100} hiza="sag" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "no better")} metin="no better on lettuce" x={1860} y={364} boyut={40} hiza="sag" agirlik={800} />
      <Baslik t={t} bas={K(1, "cold tap water")} metin={m.baslik!.satirlar[1]} x={1860} y={495} boyut={92} hiza="sag" renk={RENK.koyuYesil} />
    </>
  );
};

export default S01;
