// Sahne 1 — geç akşam yemeği: saat, tabak, sağda başlık ve +18%.
import React from "react";
import { BaslikBlok, Etiket, Kamera, INTER, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tBaslik = K(0, "dinner late");
  const tVurgu = K(1, "18 percent");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1720], [0, 0, 1660])}>
        <Etiket t={t} bas={K(1, "ten o'clock")} capa={[520, 140]} konum={[880, 110]} metin="10 PM DINNER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "same meal")} capa={[760, 720]} konum={[1090, 690]} metin="SAME MEAL" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={tBaslik} satirlar={b.satirlar} x={1840} y={250} boyut={100} hiza="sag" />
      <VurguRozet t={t} bas={tVurgu} vurgu={b.vurgu!} not={b.not} x={1610} y={470} genislik={440} boyut={130} />
      <Not t={t} bas={K(1, "20 young adults")} metin="Trial of 20 young adults" x={1830} y={720} hiza="sag" boyut={36} agirlik={800} />
      {s.meta.etiket && (
        <div style={{ position: "absolute", right: 80, top: 840, opacity: eout(ilerle(t, K(1, "trial"), 0.5)), background: RENK.lacivert,
          color: "#fff", borderRadius: 999, padding: "12px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 26 }}>{s.meta.etiket}</div>
      )}
    </>
  );
};

export default S01;
