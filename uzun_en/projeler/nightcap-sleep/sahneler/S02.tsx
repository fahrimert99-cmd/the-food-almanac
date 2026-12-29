// Sahne 2: saat altı saat ilerler; yatarken nefeste alkol yok.
// Görseldeki bozuk Roma rakamları temiz bir kadranla örtülür.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, einout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const CX = 909, CY = 233, R = 130;

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAlti = K(0, "six"), tYat = K(1, "lights out"), tYok = K(1, "no alcohol");
  const p = einout(ilerle(t, tAlti, tYat - tAlti));
  // akrep 6 saat (180°) döner, yelkovan 6 tur atar
  const saat = -90 + 180 * p, dk = -90 + 2160 * p;
  const uc = (aci: number, r: number): [number, number] =>
    [CX + r * Math.cos((aci * Math.PI) / 180), CY + r * Math.sin((aci * Math.PI) / 180)];
  const [hx, hy] = uc(saat, 68), [mx, my] = uc(dk, 102);
  const yay = 180 * p;
  const [ax, ay] = uc(-90, R - 30), [bx, by] = uc(-90 + yay, R - 30);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 15, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={CX} cy={CY} r={R} fill="#EFE7CC" stroke="#8A7656" strokeWidth={3} />
          {yay > 0.5 && <path d={`M ${CX} ${CY} L ${ax} ${ay} A ${R - 30} ${R - 30} 0 0 1 ${bx} ${by} Z`} fill={RENK.altin} opacity={0.28} />}
          {Array.from({ length: 12 }, (_, k) => {
            const [x1, y1] = uc(k * 30, R - 26), [x2, y2] = uc(k * 30, R - 8);
            return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={RENK.murekkep} strokeWidth={k % 3 ? 4 : 8} />;
          })}
          <line x1={CX} y1={CY} x2={hx} y2={hy} stroke={RENK.murekkep} strokeWidth={11} strokeLinecap="round" />
          <line x1={CX} y1={CY} x2={mx} y2={my} stroke={RENK.murekkep} strokeWidth={6} strokeLinecap="round" />
          <circle cx={CX} cy={CY} r={12} fill={RENK.murekkep} />
        </svg>
        <Etiket t={t} bas={K(0, "alcohol")} bitis={tYat - 0.2} capa={[1080, 780]} konum={[1500, 660]} metin="THE ALCOHOL" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={tAlti} metin="6 HOURS" x={1540} y={260} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "before")} metin="before bed" x={1540} y={340} hiza="orta" genislik={500} boyut={42} agirlik={800} />
      <Baslik t={t} bas={tYat} metin="LIGHTS OUT" x={360} y={300} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={tYok} vurgu="NO ALCOHOL" not="on their breath" x={360} y={390} boyut={74} genislik={470} renk={RENK.yesil} />
    </>
  );
};

export default S02;
