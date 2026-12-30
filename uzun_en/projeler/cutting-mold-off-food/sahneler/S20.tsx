// Sahne 20 — Comté deneyi: küf üstte, iki toksin izlendi, biri citrinin.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIki = K(0, "two toxins");
  const tCit = K(1, "citrinin");
  const [s1, a1] = pop(t, tCit, 0.5);
  const [s2, a2] = pop(t, tIki + 0.2, 0.5);
  const [s3, a3] = pop(t, K(1, "bread study"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 40, 1760])}>
        <Etiket t={t} bas={K(0, "toxin-producing mold")} capa={[900, 320]} konum={[430, 220]} metin="TOXIN-PRODUCING MOLD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "Comté")} capa={[700, 600]} konum={[300, 560]} metin="COMTÉ" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={tIki} satirlar={["TWO", "TOXINS"]} x={1860} y={260} boyut={100} hiza="sag" />
      {/* iki toksin: ilki sonradan citrinin adını alır */}
      {a1 === 0 && (
        <div style={{ position: "absolute", left: 1660, top: 470, transform: `translate(-50%, 0) scale(${s2})`, opacity: a2 }}>
          <Hap metin="TOXIN 1" renk={RENK.gri} boyut={30} />
        </div>
      )}
      <div style={{ position: "absolute", left: 1660, top: 470, transform: `translate(-50%, 0) scale(${s1})`, opacity: a1 }}>
        <Hap metin="CITRININ" renk={RENK.mercan} boyut={34} />
      </div>
      <div style={{ position: "absolute", left: 1660, top: 560, transform: `translate(-50%, 0) scale(${s2})`, opacity: a2 }}>
        <Hap metin="TOXIN 2" renk={RENK.gri} boyut={30} />
      </div>
      <div style={{ position: "absolute", left: 1660, top: 645, transform: `translate(-50%, 0) scale(${s3})`, opacity: a3 }}>
        <Hap metin="ALSO IN BREAD STUDY" renk={RENK.altin} boyut={24} />
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S20;
