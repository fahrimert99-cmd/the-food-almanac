// Sahne 23 — 2024 çalışması: marul, salatalık ve domatese laboratuvarda E. coli bulaştırıldı.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, KaynakEtiketi, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSus = K(1, "strain");
  const [sc, al] = pop(t, tSus, 0.5);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "lettuce")} capa={[340, 600]} konum={[340, 850]} metin="LETTUCE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "cucumbers")} capa={[960, 600]} konum={[960, 850]} metin="CUCUMBERS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "tomatoes")} capa={[1575, 600]} konum={[1575, 850]} metin="TOMATOES" renk={RENK.mercan} />
        {[340, 960, 1575].map((x, i) => (
          <Parcaciklar key={x} t={t} bas={tSus + i * 0.15} kaynak={[x, 340]} hedef={[x, 520]} adet={14} kavis={-10}
            renk={RENK.mercan} boyut={7} tohum={`e${i}`} />
        ))}
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "somewhat different")} metin="A SOMEWHAT DIFFERENT STORY" x={960} y={170} boyut={76}
        renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 252, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="E. COLI STRAIN · IN THE LAB" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S23;
