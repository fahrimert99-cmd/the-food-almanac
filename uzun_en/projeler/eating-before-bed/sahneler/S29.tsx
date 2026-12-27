// Sahne 29 — sırtüstü yatan adam: dolu mideden boğaza doğru asit; yerçekimi artık yardım etmiyor.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYer = K(1, "Gravity"), tAsit = K(0, "acid");
  const aOk = eout(ilerle(t, tYer + 0.2, 0.6));
  return (
    <>
      {/* pencere üstten kırpılır: duvar prizi dışarıda */}
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 150, 1650], [10, 168, 1580])}>
        <Etiket t={t} bas={K(0, "still full")} capa={[800, 700]} konum={[1290, 760]} metin="STOMACH STILL FULL" renk={RENK.altin} boyut={28} />
        <Etiket t={t} bas={K(0, "lie flat")} capa={[470, 900]} konum={[1270, 920]} metin="LYING FLAT" renk={RENK.lacivert} boyut={28} />
        <Parcaciklar t={t} bas={K(0, "travel back")} kaynak={[800, 680]} hedef={[500, 500]} adet={52} aralik={0.11} omur={1.6}
          kavis={-70} boyut={9} yayilma={50} hedefYayilma={40} renk={RENK.altinAcik} tohum="s29" />
        <Etiket t={t} bas={K(0, "throat")} capa={[500, 500]} konum={[560, 260]} metin="TOWARD THE THROAT" renk={RENK.mercan} boyut={28} />
      </Kamera>
      <BaslikBlok t={t} bas={tAsit} satirlar={s.meta.baslik!.satirlar} x={1510} y={200} boyut={130} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aOk }}>
        {[1400, 1510, 1620].map((x) => (
          <g key={x} stroke={RENK.lacivert} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none"
            transform={`translate(0 ${8 * Math.sin(t * 2.4)})`}>
            <line x1={x} y1={420} x2={x} y2={520} />
            <polyline points={`${x - 24},492 ${x},524 ${x + 24},492`} />
          </g>
        ))}
      </svg>
      <Not t={t} bas={K(1, "no longer")} metin="Gravity is no longer helping" x={1510} y={560} hiza="orta" genislik={620} boyut={40} />
    </>
  );
};

export default S29;
