// Sahne 22 — beyaz pirinç: kızarmamış patates yerine geçince daha yüksek oran; pirinç tüketimi düşüktü.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[2].bas - 0.25, b2 = c[3].bas - 0.25;
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(0, "white rice")} metin="WHITE RICE" capa={[450, 360]} konum={[220, 180]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "potatoes")} metin="NON-FRIED POTATOES" capa={[930, 580]} konum={[960, 300]} renk={RENK.koyuYesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={800} />
      <BaslikBlok t={t} bas={0.3} satirlar={["NOT WHITE", "RICE"]} x={1860} y={230} boyut={110} hiza="sag" />
      <Not t={t} bas={K(1, "higher rate") - 0.1} metin="Potatoes → white rice:" x={1860} y={500} hiza="sag" genislik={600} boyut={36} bitis={b1} />
      <Not t={t} bas={K(1, "higher rate")} metin="HIGHER DIABETES RATE (a link)" x={1860} y={560} hiza="sag" genislik={520} boyut={48} agirlik={800} renk={RENK.mercan} bitis={b1} />
      <Not t={t} bas={K(2, "pile up")} metin="Swapping potatoes for a pile of white rice may not help" x={1860} y={520} hiza="sag" genislik={580} boyut={44} agirlik={800} bitis={b2} />
      <Ikon t={t} bas={K(3, "fairly low")} ad="uyari" zemin={RENK.altin} x={1785} y={520} boyut={110} />
      <Not t={t} bas={K(3, "rice intake")} metin="Rice intake was fairly low in these groups" x={1860} y={610} hiza="sag" genislik={580} boyut={42} agirlik={800} />
      <Not t={t} bas={K(3, "with care")} metin="Read this part with care" x={1860} y={760} hiza="sag" genislik={580} boyut={36} />
    </>
  );
};

export default S22;
