// Sahne 17 — tansiyon ölçümü başta ve her hafta: takvim hücreleri sırayla işaretlenir.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, INTER, ANTON, pop, AltSis } from "../kutuphane";

// takvim hücre merkezleri (görsel koordinatı)
const X = [1111, 1220, 1327, 1444, 1562];
const Y = [217, 326];

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBas = K(1, "before the study"), tHafta = K(1, "every week"), tAlti = K(1, "six weeks");
  const hucreler = [
    { m: "START", x: X[0], y: Y[0], bas: tBas },
    ...[1, 2, 3, 4, 5, 6].map((n) => ({
      m: `WK ${n}`, x: X[n < 5 ? n : n - 5], y: Y[n < 5 ? 0 : 1], bas: tHafta + ((n - 1) * (tAlti - tHafta + 0.2)) / 5,
    })),
  ];
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1820])}>
        <Etiket t={t} bas={K(0, "usual food")} bitis={K(1, "blood pressure") - 0.2} capa={[1060, 830]} konum={[1500, 800]} metin="USUAL FOOD + ACTIVITY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "blood pressure")} capa={[700, 330]} konum={[520, 150]} metin="BLOOD PRESSURE" renk={RENK.mercan} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {hucreler.map((h, i) => {
            const [sc, al] = pop(t, h.bas, 0.45);
            if (al <= 0) return null;
            return (
              <g key={i} opacity={al} transform={`translate(${h.x} ${h.y}) scale(${sc})`}>
                <circle r={45} fill={i === 0 ? RENK.altin : RENK.koyuYesil} />
                <text textAnchor="middle" y={9} style={{ fontFamily: INTER, fontWeight: 800, fontSize: i === 0 ? 23 : 26, fill: "#fff" }}>{h.m}</text>
              </g>
            );
          })}
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(2, "follow the change")} metin="CHANGE" x={110} y={660} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "over time")} metin="OVER TIME" x={110} y={770} boyut={104} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(2, "not just")} ad="carpi" x={1335} y={690} boyut={76} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(2, "not just")} metin="NOT JUST THE END" x={1390} y={690} boyut={34} renk={RENK.lacivert} font="inter" />
    </>
  );
};

export default S17;
