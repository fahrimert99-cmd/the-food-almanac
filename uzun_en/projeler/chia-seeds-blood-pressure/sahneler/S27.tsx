// Sahne 27 — tam ve öğütülmüş chia benzer; kısa testlerin sınırları.
import React from "react";
import { Baslik, Etiket, Ikon, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; metin: string; y: number }> = ({ t, bas, metin, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 160, top: y, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
      background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "12px 32px", fontFamily: INTER,
      fontWeight: 800, fontSize: 34, letterSpacing: 1.5, color: RENK.lacivert, whiteSpace: "nowrap" }}>{metin}</div>
  );
};

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.3;
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [90, 50, 1740])}>
        <Etiket t={t} bas={K(0, "whole and")} capa={[520, 500]} konum={[290, 420]} metin="WHOLE SEEDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "in bread")} capa={[1330, 620]} konum={[1500, 920]} metin="BREAD" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "13")} bitis={gec} vurgu="13" not="healthy volunteers" x={1660} y={140} genislik={330} />
      <Baslik t={t} bas={K(0, "ground chia")} bitis={gec} metin="WHOLE ≈ GROUND" x={560} y={170} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "short tests")} metin="SHORT TESTS" x={1665} y={165} boyut={76} hiza="orta" renk={RENK.lacivert} />
      <Ikon t={t} bas={K(1, "two hours")} ad="saat" x={100} y={175} boyut={88} zemin={RENK.altin} />
      <Cip t={t} bas={K(1, "two hours")} metin="ONLY 2 HOURS" y={143} />
      <Cip t={t} bas={K(1, "without diabetes")} metin="PEOPLE WITHOUT DIABETES" y={237} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S27;
