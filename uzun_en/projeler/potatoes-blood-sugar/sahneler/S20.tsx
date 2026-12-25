// Sahne 20 — patates yerine tam tahıl: %8 daha düşük oran; esmer pirinç tek başına bunu göstermedi.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tPirinc = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 60, 1800])}>
        <Etiket t={t} bas={K(0, "potatoes")} metin="POTATOES" capa={[760, 710]} konum={[1010, 900]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "whole grains")} metin="WHOLE GRAINS" capa={[800, 450]} konum={[960, 220]} renk={RENK.koyuYesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} taraf="sag" genislik={820} />
      <BaslikBlok t={t} bas={K(0, "swapping")} satirlar={["WHOLE GRAINS", "INSTEAD"]} x={1850} y={200} boyut={100} hiza="sag" />
      <Not t={t} bas={K(0, "three weekly")} metin="3 weekly servings swapped (modeled)" x={1850} y={385} hiza="sag" genislik={640} boyut={32} />
      <VurguRozet t={t} bas={K(1, "8 percent")} vurgu="–8%" not="diabetes rate, all potatoes (a link)" x={1590} y={470} genislik={460} boyut={130} />
      <Not t={t} bas={tPirinc} metin="BROWN RICE ALONE" x={1810} y={770} hiza="sag" genislik={500} boyut={40} agirlik={800} />
      <Not t={t} bas={K(2, "did not")} metin="did not show that pattern" x={1810} y={830} hiza="sag" genislik={500} boyut={32} />
      <Ikon t={t} bas={K(2, "did not")} ad="carpi" zemin={RENK.mercan} x={1270} y={815} boyut={84} />
    </>
  );
};

export default S20;
