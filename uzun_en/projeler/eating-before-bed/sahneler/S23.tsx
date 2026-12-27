// Sahne 23 — MTNR1B varyantını taşıyanlarda etki daha güçlü (grubun yaklaşık yarısı).
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGuc = K(0, "stronger"), tGen = K(0, "melatonin receptor"), tAd = K(0, "MTNR1B"), tYari = K(1, "half");
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        {/* aydaki kopuk çizim parçası */}
        <div style={{ position: "absolute", left: 668, top: 222, width: 104, height: 112,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 75%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={tGen} capa={[830, 560]} konum={[1330, 360]} metin="MELATONIN RECEPTOR GENE" renk={RENK.koyuYesil} boyut={28} />
      </Kamera>
      <Baslik t={t} bas={tGuc} metin="STRONGER" x={60} y={380} boyut={90} renk={RENK.mercan} />
      <Baslik t={t} bas={tGuc + 0.18} metin="EFFECT" x={60} y={495} boyut={90} renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "carry")} metin="in people who carry a common variation" x={64} y={575} genislik={320} boyut={34} />
      <Baslik t={t} bas={tAd} metin="MTNR1B" x={1600} y={210} boyut={110} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={tYari} vurgu="≈ HALF" not="of the group" x={1670} y={450} genislik={390} boyut={110} />
    </>
  );
};

export default S23;
