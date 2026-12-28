// Sahne 34 — MR çalışması: ince bağırsaktaki su.
import React from "react";
import { Etiket, Hap, KaynakEtiketi, Kamera, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, metin: string, left: number, top: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left, top, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin={metin} renk={renk} boyut={28} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1800])}>
        <Parcaciklar t={t} bas={K(1, "more than doubled")} kaynak={[1780, 640]} hedef={[850, 660]} adet={28} renk="#6FA8C9" boyut={8} tohum="s34" kavis={-120} />
        <Etiket t={t} bas={K(1, "small bowel")} capa={[840, 620]} konum={[840, 450]} metin="SMALL BOWEL" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "kiwi")} capa={[1400, 660]} konum={[1640, 920]} metin="KIWI" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      {hap(K(0, "mri"), "MRI STUDY", 56, 140, RENK.altin)}
      {hap(K(1, "14"), "14 HEALTHY ADULTS", 56, 915 - 690, RENK.yesil)}
      <VurguRozet t={t} bas={K(1, "doubled")} vurgu="2×+" not="water in the small bowel" x={1685} y={130} genislik={390} />
      {hap(K(1, "compared with"), "VS SUGARY DRINK", 1500, 370, RENK.mercan)}
    </>
  );
};

export default S34;
