// Sahne 32 — boş etiketli dört şişe: glisinat için iyi deneme yok; pahalı etiket güçlü kanıt değil.
import React from "react";
import { Baslik, Ikon, INTER, Kamera, RENK, SP, eout, kameraYolu, kelimeZamani, ilerle, pop, sol } from "../kutuphane";

// şişe etiketlerinin merkezleri (görsel koordinatı)
const ETIKET: [number, number][] = [[318, 605], [741, 655], [1176, 650], [1605, 655]];

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGly = K(0, "glycinate"), tDiger = K(0, "other forms"), tSus = K(1, "fancy label");
  const pSus = eout(ilerle(t, tSus, 0.6));
  const gecis = s.cumleler[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        {ETIKET.map(([x, y], i) => {
          const [sc, al] = pop(t, i === 0 ? tGly : tDiger + (i - 1) * 0.18, 0.5);
          return (
            <div key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
              textAlign: "center", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert, whiteSpace: "nowrap" }}>
              {i === 0 ? <div style={{ fontSize: 33, letterSpacing: 1 }}>GLYCINATE</div>
                : <><div style={{ fontSize: 76, lineHeight: 1, color: RENK.gri }}>?</div><div style={{ fontSize: 24, letterSpacing: 2 }}>OTHER FORM</div></>}
            </div>
          );
        })}
        {/* pahalı etiket: altın çerçeve */}
        <div style={{ position: "absolute", left: 196, top: 448, width: 244, height: 306, borderRadius: 14, opacity: pSus,
          border: `9px solid ${RENK.altin}`, transform: `scale(${1.12 - 0.12 * pSus})` }} />
      </Kamera>
      <Baslik t={t} bas={K(0, "no good trial")} bitis={gecis} metin="NO GOOD TRIAL" x={960} y={118} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 180, textAlign: "center", fontFamily: INTER, fontWeight: 600, fontSize: 34,
        color: RENK.lacivert, opacity: eout(ilerle(t, K(0, "for sleep"), 0.5)) * sol(t, gecis) }}>that it beats other forms for sleep in older adults</div>
      <Baslik t={t} bas={tSus} metin="FANCY LABEL" x={960} y={118} boyut={100} renk={RENK.altin} hiza="orta" />
      <Baslik t={t} bas={K(1, "strong evidence")} metin="NOT STRONG EVIDENCE" x={960} y={226} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <Ikon t={t} bas={K(1, "isn't")} ad="carpi" x={448} y={450} boyut={84} zemin={RENK.mercan} />
    </>
  );
};

export default S32;
