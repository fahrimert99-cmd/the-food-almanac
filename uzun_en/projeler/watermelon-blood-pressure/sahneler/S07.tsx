// Sahne 7 — zincir: citrulline → L-arginine → nitric oxide → damar duvarı gevşer.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Parcaciklar, RENK, SP, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tNO = K(1, "nitric oxide");
  // zincirdeki boncuk vurgusu: her adımda sağa kayar
  const halkalar = [
    { x: 637, bas: K(0, "citrulline"), renk: RENK.mercan },
    { x: 865, bas: K(0, "L-arginine"), renk: RENK.altin },
    { x: 1090, bas: tNO, renk: RENK.koyuYesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1760])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {halkalar.map((h, i) => {
            const p = ilerle(t, h.bas, 0.5);
            return p > 0 ? <circle key={i} cx={h.x} cy={541} r={46 - 8 * p} fill="none" stroke={h.renk} strokeWidth={7} opacity={p} /> : null;
          })}
        </svg>
        <Parcaciklar t={t} bas={K(1, "tiny gas")} kaynak={[1090, 530]} hedef={[1250, 545]} adet={50} kavis={-150} yayilma={40}
          hedefYayilma={90} tohum="no" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "vessel walls")} capa={[1290, 615]} konum={[1420, 780]} metin="VESSEL WALL" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(1, "raw material")} capa={[865, 560]} konum={[865, 760]} metin="RAW MATERIAL" renk={RENK.altin} boyut={30} />
      </Kamera>
      <AdimAkisi t={t} x={960} y={210} boyut={40} adimlar={[
        { bas: K(0, "citrulline"), metin: "CITRULLINE", renk: RENK.mercan },
        { bas: K(0, "L-arginine"), metin: "L-ARGININE", renk: RENK.altin },
        { bas: tNO, metin: "NITRIC OXIDE", renk: RENK.koyuYesil },
      ]} />
      <Baslik t={t} bas={K(1, "relax")} metin="RELAX" x={1600} y={390} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S07;
