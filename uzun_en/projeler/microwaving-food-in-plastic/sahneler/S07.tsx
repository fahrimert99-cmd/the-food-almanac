// Sahne 7 — santimetrekare başına parçacık sayısı; tırnak ölçüsü.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tTirnak = K(1, "square centimeter");
  const [sc, al] = pop(t, tTirnak, 0.55);
  const pN = eout(ilerle(t, K(1, "fingernail"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(0, "microplastic particles")} bitis={tTirnak - 0.2} capa={[690, 345]} konum={[1180, 230]} metin="MICROPLASTICS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "nanoplastics")} bitis={tTirnak - 0.2} capa={[690, 800]} konum={[1180, 700]} metin="NANOPLASTICS" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "square centimeter")} metin={b.satirlar[0]} x={1610} y={170} boyut={76} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "4 million")} vurgu={b.vurgu!} not="microplastics" x={1610} y={250} genislik={500} />
      <VurguRozet t={t} bas={K(0, "2 billion")} vurgu="≈2 BILLION" not="nanoplastics" x={1610} y={470} genislik={500} boyut={88} renk={RENK.mercan} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1360, top: 700, width: 500, height: 230, transform: `scale(${sc})`, opacity: al,
          background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, boxSizing: "border-box" }}>
          <svg width={492} height={222}>
            <rect x={36} y={50} width={110} height={110} fill="none" stroke={RENK.lacivert} strokeWidth={6} />
            <text x={91} y={196} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, fill: RENK.lacivert }}>1 cm²</text>
            <text x={215} y={125} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 54, fill: RENK.altin }}>≈</text>
            <g opacity={pN}>
              {/* parmak ucu ve tırnak */}
              <path d="M 300 205 L 300 85 C 300 15 420 15 420 85 L 420 205" fill="#EBC9AE" stroke={RENK.lacivert} strokeWidth={5} />
              <path d="M 316 130 L 316 85 C 316 37 404 37 404 85 L 404 130 C 380 145 340 145 316 130 Z" fill="#F6DCD3" stroke={RENK.lacivert} strokeWidth={4} />
            </g>
          </svg>
        </div>
      )}
    </>
  );
};

export default S07;
