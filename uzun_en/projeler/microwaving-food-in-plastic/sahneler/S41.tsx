// Sahne 41 — Tayvan denemesi: melamin ve seramik kâse.
import React from "react";
import { Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, metin: string, y: number, renk: string, bitis = 1e9, boyut = 32) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 960, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
        <Hap metin={metin} renk={renk} boyut={boyut} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "melamine bowls")} capa={[260, 640]} konum={[400, 250]} metin="MELAMINE (HARD PLASTIC)" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "ceramic ones")} capa={[1650, 640]} konum={[1640, 250]} metin="CERAMIC" renk={RENK.yesil} />
      </Kamera>
      {hap(K(0, "bowl itself"), "THE BOWL MATTERS TOO", 170, RENK.altin, K(1, "small trial") - 0.1)}
      {hap(K(1, "small trial"), "SMALL TRIAL · TAIWAN", 140, RENK.altin, K(2, "12 volunteers") - 0.2)}
      <VurguRozet t={t} bas={K(2, "12 volunteers")} vurgu="12" not="volunteers, aged 20–27" x={960} y={110} genislik={380} />
      {hap(K(2, "very hot"), "VERY HOT SOUP", 915, RENK.mercan)}
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "In a small")} />}
    </>
  );
};

export default S41;
