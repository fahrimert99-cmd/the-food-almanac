// Sahne 20 — doz denemesi: üç kâse = üç grup.
import React from "react";
import { Baslik, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string }> = ({ t, bas, x, y, metin, renk = RENK.mercan }) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={32} />
    </div>
  );
};

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t39 = K(1, "Thirty-nine"), tYok = K(1, "no watermelon");
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1840])}>
        <Cip t={t} bas={tYok} x={376} y={900} metin="NO WATERMELON" renk={RENK.lacivert} />
        <Cip t={t} bas={K(1, "one cup")} x={942} y={900} metin="1 CUP A DAY" />
        <Cip t={t} bas={K(1, "two cups")} x={1525} y={900} metin="2 CUPS A DAY" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "2025")} bitis={t39 - 0.3} metin="2025" x={960} y={200} boyut={170} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "Illinois")} bitis={t39 - 0.3} metin="Illinois Institute of Technology" x={960} y={295} boyut={40} hiza="orta" genislik={900} agirlik={800} />
      <VurguRozet t={t} bas={t39} bitis={tYok - 0.35} vurgu="39" not="adults with elevated blood pressure" x={960} y={120} genislik={600} boyut={120} />
      <Baslik t={t} bas={tYok} metin={(s.meta.baslik?.satirlar ?? []).join(" ")} x={960} y={200} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <Cip t={t} bas={K(1, "four weeks")} x={960} y={320} metin="FOR 4 WEEKS" renk={RENK.altin} />
    </>
  );
};

export default S20;
