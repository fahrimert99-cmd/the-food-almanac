// Sahne 59 — sindirimde parçalanma, kana geçen küçük parçalar, kıkırdak onarımı gösterilmedi.
import React from "react";
import { Etiket, Hap, Kamera, Parcaciklar, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKan = K(1, "bloodstream");
  const tYok = K(1, "nothing");
  const [sc, al] = pop(t, tKan, 0.5);
  return (
    <>
      <Kamera gorsel="tam/59" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        {/* görseldeki küçük harfi örter */}
        <div style={{ position: "absolute", left: 1427, top: 902, width: 80, height: 80,
          background: `radial-gradient(circle, ${kagit(1)} 0%, ${kagit(1)} 45%, ${kagit(0)} 72%)` }} />
        <Etiket t={t} bas={K(0, "Collagen")} capa={[610, 195]} konum={[830, 120]} metin="COLLAGEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "broken down")} bitis={tYok} capa={[570, 650]} konum={[260, 750]} metin="BROKEN DOWN" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "small fragments")} capa={[742, 846]} konum={[420, 900]} metin="SMALL FRAGMENTS" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(1, "reach")} kaynak={[660, 660]} hedef={[970, 520]} adet={26} omur={1.4} kavis={-60}
          renk={RENK.altin} hedefYayilma={50} boyut={9} tohum="s59" />
        <div style={{ position: "absolute", left: 970, top: 520, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
          <Hap metin="BLOODSTREAM" renk={RENK.mercan} />
        </div>
        <Etiket t={t} bas={K(1, "knee cartilage")} capa={[1275, 515]} konum={[1010, 300]} metin="KNEE CARTILAGE" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(1, "rebuilds")} vurgu="NOT SHOWN" not="to rebuild it, in what we reviewed" x={1030} y={650}
        renk={RENK.mercan} genislik={310} boyut={58} />
    </>
  );
};

export default S59;
