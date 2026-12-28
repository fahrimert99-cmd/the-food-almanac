// Sahne 51 — kivi alerjisi: kimler uzak durmalı
import React from "react";
import { Baslik, Hap, Ikon, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!.satirlar;
  const tAny = K(1, "Anyone"), tItch = K(2, "itchy mouth"), tAna = K(2, "anaphylaxis");
  const pL = eout(ilerle(t, K(2, "to anaphylaxis"), 0.6));
  const hap = (bas: number, x: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return al > 0 ? (
      <div style={{ position: "absolute", left: x, top: 640, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={32} />
      </div>
    ) : null;
  };
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(2, "Reactions")} />
      <Baslik t={t} bas={K(0, "who should")} bitis={tAny - 0.1} metin="WHO SHOULD SKIP KIWI?" x={1110} y={330} boyut={66} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "kiwi allergy")} metin={b[0]} x={1130} y={240} boyut={108} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "allergy")} metin={b[1]} x={1130} y={380} boyut={132} renk={RENK.mercan} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={1220} y1={640} x2={1220 + 460 * pL} y2={640} stroke={RENK.lacivert} strokeWidth={6} strokeDasharray="14 10" opacity={pL} />
      </svg>
      {hap(tItch, 1220, "ITCHY MOUTH", RENK.altin)}
      {hap(tAna, 1660, "ANAPHYLAXIS", RENK.mercan)}
      <Ikon t={t} bas={K(2, "medical emergency")} ad="uyari" x={1180} y={800} boyut={100} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(2, "medical emergency")} metin="MEDICAL EMERGENCY" x={1260} y={800} boyut={64} renk={RENK.mercan} />
    </>
  );
};

export default S51;
