// Sahne 16 — tek çalışma yanıltabilir; meta-analiz birçok denemeyi tek kapta toplar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Parcaciklar, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMeta = K(1, "meta-analysis");
  return (
    <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1880], [60, 40, 1780])}>
      {/* sağ alttaki imza harfi */}
      <div style={{ position: "absolute", left: 1750, top: 975, width: 140, height: 105,
        background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 60%, ${kagit(0)} 100%)` }} />
      <Etiket t={t} bas={K(0, "Single studies")} bitis={K(1, "combine") - 0.3} capa={[390, 690]} konum={[390, 340]} metin="ONE STUDY" renk={RENK.altin} />
      <Etiket t={t} bas={K(0, "small ones")} bitis={K(1, "combine") - 0.3} capa={[560, 660]} konum={[800, 420]} metin="SMALL ONES CAN MISLEAD" renk={RENK.mercan} />
      {/* bardaklardan şişeye akan parçacıklar: sonuçların birleştirilmesi */}
      {[[330, 640], [640, 600], [950, 570]].map(([x, y], i) => (
        <Parcaciklar key={i} t={t} bas={K(1, "combine") + i * 0.15} kaynak={[x, y]} hedef={[1415, 640]} adet={22} aralik={0.2}
          omur={1.6} kavis={-330} renk={RENK.mercan} boyut={8} tohum={`s16-${i}`} />
      ))}
      <BaslikBlok t={t} bas={tMeta} satirlar={["META-ANALYSIS"]} x={130} y={260} boyut={120} renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "pools")} metin="pools the results of many trials" x={136} y={345} boyut={38} />
      <Etiket t={t} bas={K(1, "results")} capa={[1520, 700]} konum={[1665, 340]} metin="POOLED RESULTS" renk={RENK.altin} />
      <Etiket t={t} bas={K(1, "many trials")} capa={[690, 690]} konum={[690, 450]} metin="MANY TRIALS" renk={RENK.yesil} />
    </Kamera>
  );
};

export default S16;
