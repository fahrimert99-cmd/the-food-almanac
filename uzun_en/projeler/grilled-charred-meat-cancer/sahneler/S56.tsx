// Sahne 56 — işlenmiş et az, kırmızı et ölçülü, sebze bol; konu yalnızca yanık izleri değil, etin kendisi.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ikinci = K(1, "Those");
  const haplar = [
    { bas: K(0, "hot dogs"), metin: "PROCESSED: GO LIGHT", renk: RENK.mercan, x: 330 },
    { bas: K(0, "red meat"), metin: "RED MEAT: MODEST", renk: RENK.altin, x: 845 },
    { bas: K(0, "vegetables"), metin: "ADD VEGETABLES", renk: RENK.yesil, x: 1330 },
  ];
  // alt kenardaki sahte yazılar ve sağdaki küçük iz pencere + yama ile gizlenir
  const yama = (x: number, y: number, w: number, h: number) => (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h,
      background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 65%, ${kagit(0)} 100%)` }} />
  );
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [120, 8, 1680], [165, 22, 1600])}>
        {yama(250, 972, 700, 100)}
        {yama(760, 980, 420, 100)}
        {yama(1390, 965, 300, 90)}
        {yama(1585, 470, 55, 75)}
        <Etiket t={t} bas={K(0, "meat portions")} bitis={ikinci - 0.2} capa={[1300, 470]} konum={[1535, 240]} metin="SMALLER PORTION" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "fill some")} bitis={ikinci - 0.2} capa={[700, 560]} konum={[330, 770]} metin="VEGETABLES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "meat itself")} capa={[1300, 470]} konum={[1525, 240]} metin="THE MEAT ITSELF" renk={RENK.mercan} boyut={32} />
      </Kamera>
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 86, opacity: al * sol(t, ikinci - 0.2),
            transform: `translate(-50%, -50%) scale(${sc})` }}>
            <Hap metin={h.metin} renk={h.renk} boyut={28} />
          </div>
        );
      })}
      <Baslik t={t} bas={K(1, "not just")} metin="NOT JUST THE DARK MARKS" x={880} y={90} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S56;
