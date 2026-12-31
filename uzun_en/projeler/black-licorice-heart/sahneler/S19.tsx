// Sahne 19 — doz büyüdükçe artış büyür; çalışmaların sınırları
import React from "react";
import { Baslik, Hap, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.2;
  const haplar = [
    { x: 398, ad: "SMALL DOSE", bas: K(0, "bigger daily"), renk: RENK.yesil },
    { x: 932, ad: "MORE", bas: K(0, "doses"), renk: RENK.altin },
    { x: 1496, ad: "MOST", bas: K(0, "went along"), renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [32, 24, 1856])}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.ad} style={{ position: "absolute", left: h.x, top: 878, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
              <Hap metin={h.ad} renk={h.renk} boyut={30} />
            </div>
          );
        })}
      </Kamera>
      <Baslik t={t} bas={K(0, "bigger daily")} bitis={gec} metin="BIGGER DOSES," x={90} y={180} boyut={100} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "bigger rises")} bitis={gec} metin="BIGGER RISES" x={90} y={300} boyut={100} renk={RENK.koyuYesil} />
      <Liste t={t} x={90} y={120} aralik={92} boyut={40} isaret="nokta" ogeler={[
        { bas: K(1, "small,"), metin: "Mostly small, short studies", renk: RENK.altin },
        { bas: K(1, "not focused"), metin: "Not focused on older adults", renk: RENK.altin },
        { bas: K(1, "your response"), metin: "Your response may differ", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S19;
