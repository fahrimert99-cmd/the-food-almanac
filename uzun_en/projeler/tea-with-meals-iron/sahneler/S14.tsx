// Sahne 14 — demlik gücü: koyu büyük kupa ile açık küçük fincan.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tAz = K(1, "less iron");
  const pDemir = eout(ilerle(t, K(1, "stronger"), 0.6));
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(2, "big dark mug")} capa={[640, 250]} konum={[930, 180]} metin="BIG DARK MUG" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "small weak cup")} capa={[1040, 700]} konum={[1200, 520]} metin="SMALL WEAK CUP" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Strength")} satirlar={b.satirlar} x={1620} y={270} boyut={130} hiza="orta" />
      {/* yönlü gösterge: demlik güçlendikçe emilim azalır (sayısız) */}
      <div style={{ position: "absolute", left: 1410, top: 620, width: 420, height: 30, borderRadius: 999, opacity: pDemir,
        background: "linear-gradient(to right, #D9B98C, #2A160C)" }} />
      <div style={{ position: "absolute", left: 1410 + 380 * eout(ilerle(t, K(1, "stronger"), 2.2)), top: 605, width: 20, height: 60,
        borderRadius: 10, background: RENK.altin, border: "3px solid #fff", opacity: pDemir }} />
      <Not t={t} bas={K(1, "stronger")} metin="stronger coffee →" x={1410} y={560} boyut={30} agirlik={800} />
      <Not t={t} bas={tAz} metin={b.not!} x={1620} y={690} hiza="orta" genislik={420} boyut={40} renk={RENK.mercan} agirlik={800} />
    </>
  );
};

export default S14;
