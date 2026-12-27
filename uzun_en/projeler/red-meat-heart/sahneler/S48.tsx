// Sahne 48 — 1. adım: işlenmiş et seyrek.
import React from "react";
import { BaslikBlok, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// takvimdeki anlamsız sayıların üstüne kâğıt yaması [x, y]
const YAMA: [number, number][] = [[395, 328], [473, 323], [511, 321], [589, 315], [627, 316], [693, 309], [405, 405], [476, 398],
  [520, 396], [595, 388], [637, 386], [570, 241]];

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 10, 1880], [50, 40, 1760])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {YAMA.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={17} ry={17} fill="#F8F6F0" />)}
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Start")} satirlar={s.meta.baslik!.satirlar} x={1840} y={250} boyut={96} hiza="sag" />
      <Not t={t} bas={K(2, "occasional")} metin="An occasional food" x={1840} y={430} hiza="sag" boyut={40} />
      <Liste t={t} x={1470} y={540} aralik={92} boyut={42} isaret="nokta" genislik={400} ogeler={["bacon", "sausage", "deli slices"].map((x) => ({
        bas: K(2, x), metin: x.toUpperCase(), renk: RENK.mercan, bitis: c[3].bas - 0.1 }))} />
      <VurguRozet t={t} bas={K(3, "one serving")} vurgu="≤ 1" not="serving a week" x={1540} y={550} genislik={460} boyut={150} />
      <Not t={t} bas={K(3, "relatively little")} metin="Harvard researchers: relatively little risk" x={1540} y={830} hiza="orta" genislik={600} boyut={28} />
    </>
  );
};

export default S48;
