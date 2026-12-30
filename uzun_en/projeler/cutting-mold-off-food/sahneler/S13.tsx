// Sahne 13 — beş ekmek türü, ekilen küfler, koruyuculu tost ekmeği.
import React from "react";
import { Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, random } from "../kutuphane";

const KUF: [number, number][] = [[310, 500], [710, 510], [1000, 520], [1290, 530], [1580, 470]];

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[1].bas - 0.1, tEk = K(0, "planted");
  const [sc, al] = pop(t, K(1, "still grew"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {KUF.map(([x, y], i) => {
            const [sk, ak] = pop(t, tEk + i * 0.16, 0.5);
            return (
              <g key={i} opacity={ak * 0.9} transform={`translate(${x} ${y}) scale(${sk})`}>
                {Array.from({ length: 10 }, (_, j) => (
                  <circle key={j} cx={(random(`${i}-${j}x`) - 0.5) * 56} cy={(random(`${i}-${j}y`) - 0.5) * 32}
                    r={7 + 8 * random(`${i}-${j}r`)} fill={j % 3 ? "#6F8A62" : "#93A18F"} />
                ))}
              </g>
            );
          })}
        </svg>
        <Etiket t={t} bas={K(0, "wheat")} bitis={son} capa={[240, 560]} konum={[300, 830]} metin="WHEAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "rye")} bitis={son} capa={[700, 610]} konum={[760, 850]} metin="RYE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "gluten-free")} bitis={son} capa={[1590, 600]} konum={[1500, 830]} metin="GLUTEN-FREE CORN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "preservatives")} capa={[240, 560]} konum={[430, 830]} metin="WITH PRESERVATIVES" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "five kinds")} bitis={son} vurgu="5" not="KINDS OF BREAD" x={960} y={80} />
      <div style={{ position: "absolute", left: 960, top: 190, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="MOLD STILL GREW, JUST MORE SLOWLY" renk={RENK.yesil} boyut={36} />
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S13;
