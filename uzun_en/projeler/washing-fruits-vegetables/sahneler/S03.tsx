// Sahne 3 — sonunda buzdolabındakileri nasıl yıkayacağını bileceksin.
import React from "react";
import { Baslik, Ikon, Kamera, RENK, SP, einout, ilerle, kelimeZamani } from "../kutuphane";

// görsel koordinatı
const URUNLER: [number, number][] = [[620, 240], [1010, 280], [820, 840], [1090, 640], [1420, 600]];

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const p = einout(ilerle(t, 0, s.sure + 0.7));
  // pencere görselin soluna taşar: çekmece sağa kayar, solda başlığa yer açılır
  const w = 2200 - 80 * p, x = -440 + 30 * p, y = -70 + 20 * p, o = 1920 / w;
  return (
    <>
      <Kamera gorsel="tam/03" pencere={[x, y, w]} sinirla={false}>
        {/* görselin kenarları zemine yumuşakça karışır */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080,
          boxShadow: `inset 0 0 130px 80px ${RENK.kagit}` }} />
      </Kamera>
      {URUNLER.map(([ux, uy], i) => (
        <Ikon key={i} t={t} bas={K(0, "what's") + i * 0.13} ad="onay" x={(ux - x) * o} y={(uy - y) * o} boyut={68} />
      ))}
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={80} y={300} boyut={32} renk={RENK.altin} font="inter" aralik={8} />
      <Baslik t={t} bas={K(0, "how to wash")} metin="HOW TO WASH" x={76} y={420} boyut={94} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "what's")} metin="WHAT'S IN" x={76} y={530} boyut={94} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "your fridge")} metin="YOUR FRIDGE" x={76} y={640} boyut={94} renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;
