import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Cetveldeki bozuk rakamlar ahşap rengi yamayla kapatılır
const YAMA: [number, number, string][] = [[643, 741, "#c9a775"], [1264, 414, "#d0a473"], [1459, 418, "#e8dcbc"]];

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "First");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [80, 48, 1760])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            {YAMA.map(([, , c], i) => (
              <radialGradient key={i} id={`yama30-${i}`}>
                <stop offset="0" stopColor={c} />
                <stop offset="0.72" stopColor={c} />
                <stop offset="1" stopColor={c} stopOpacity="0" />
              </radialGradient>
            ))}
          </defs>
          {YAMA.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={34} fill={`url(#yama30-${i})`} />)}
        </svg>
        <Etiket t={t} bas={K(0, "freezer")} capa={[800, 560]} konum={[400, 420]} metin="FROZEN BLUEBERRIES" renk={RENK.koyuYesil} boyut={32} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "practical") - 0.2, 0.5))} taraf="sag" genislik={680} opak={0.95} />
      <BaslikBlok t={t} bas={K(0, "freezer")} satirlar={["FREEZER", "DETAIL"]} x={1620} y={280} boyut={120} hiza="orta" bitis={t2 - 0.15} />
      <Not t={t} bas={K(0, "surprise")} metin="coming in the practical part" x={1620} y={530} hiza="orta" boyut={34} agirlik={800} genislik={520} bitis={t2 - 0.15} />
      <Not t={t} bas={t2} metin="FIRST" x={1620} y={230} hiza="orta" boyut={40} agirlik={800} renk={RENK.altin} genislik={520} />
      <BaslikBlok t={t} bas={K(1, "much longer")} satirlar={["A MUCH", "LONGER", "STUDY"]} x={1620} y={360} boyut={110} hiza="orta" />
    </>
  );
};

export default S30;
