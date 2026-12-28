// Sahne 27 — hayvan çalışmaları: sıçan ve fare, yüksek dozlar, genetik materyale zarar veren bileşik.
import React from "react";
import { AdimAkisi, AltSis, Baslik, Etiket, Hap, INTER, Kamera, Ortu, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani,
  pop, sol } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const c3 = c[3].bas + 0.35, c4 = c[4].bas - 0.2;
  const pO = eout(ilerle(t, c[3].bas + 0.25, 0.5)) * sol(t, c4);
  const [sr, ar] = pop(t, K(4, "Rodents"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [40, 30, 1840], [130, 90, 1680])}>
        <Etiket t={t} bas={K(1, "rats and mice")} bitis={c3} capa={[800, 640]} konum={[350, 400]} metin="RATS AND MICE" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "drinking water")} bitis={c3} capa={[1230, 650]} konum={[1610, 560]} metin="IN DRINKING WATER" renk={RENK.altin} />
      </Kamera>
      <Ortu a={0.9 * pO} />
      <Baslik t={t} bas={K(0, "animals")} bitis={c3} metin="ANIMAL STUDIES" x={56} y={190} boyut={80} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "raised")} bitis={c[2].bas - 0.2} vurgu="RISK ↑" not="several types of cancer" x={1620} y={160} genislik={460}
        boyut={96} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(2, "doses")} bitis={c3} vurgu="HIGH DOSES" x={1620} y={180} genislik={480} boyut={72} renk={RENK.mercan} />
      <Baslik t={t} bas={c[3].bas + 0.4} bitis={c4} metin="INSIDE THE BODY" x={960} y={320} boyut={90} renk={RENK.lacivert} hiza="orta" />
      {pO > 0 && (
        <div style={{ opacity: sol(t, c4) }}>
          <AdimAkisi t={t} x={960} y={560} boyut={34} numarali={false} adimlar={[
            { bas: c[3].bas + 0.8, metin: "ACRYLAMIDE", renk: RENK.altin },
            { bas: K(3, "another compound"), metin: "ANOTHER COMPOUND", renk: RENK.mercan },
            { bas: K(3, "damages genetic"), metin: "DAMAGES GENETIC MATERIAL", renk: RENK.mercan },
          ]} />
        </div>
      )}
      <div style={{ position: "absolute", left: 960, top: 150, transform: `translate(-50%,0) scale(${sr})`, opacity: ar, background: "#FCF8EC",
        border: `4px solid ${RENK.altin}`, borderRadius: 28, padding: "14px 44px", textAlign: "center", whiteSpace: "nowrap", fontFamily: INTER,
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontWeight: 800, fontSize: 48, color: RENK.lacivert }}>RODENTS ≠ PEOPLE</div>
        <div style={{ fontWeight: 600, fontSize: 28, color: RENK.koyuYesil, opacity: eout(ilerle(t, K(4, "handle"), 0.4)) }}>they handle it somewhat differently</div>
      </div>
    </>
  );
};

export default S27;
