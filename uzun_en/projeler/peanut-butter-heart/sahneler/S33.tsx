// Sahne 33 — Deakin çalışması: katılımcılar solda, müdahale sağda; kavanoz ortada.
import React from "react";
import { Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, x: number, y: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={24} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        {/* kavanozdaki sahte yazı boş etiketle örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <rect x={920} y={600} width={74} height={58} rx={9} fill="#ead9b0" stroke="#3a2a1a" strokeWidth={2.5} />
        </svg>
        <Etiket t={t} bas={K(0, "peanut butter")} capa={[958, 560]} konum={[958, 170]} metin="PEANUT BUTTER" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={0.1} />}
      {hap(K(0, "Deakin University"), 210, 170, "DEAKIN UNIVERSITY", RENK.lacivert)}
      <VurguRozet t={t} bas={K(0, "120")} vurgu="120" not="ADULTS OVER 65" x={170} y={250} genislik={280} boyut={96} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "76")} vurgu="76" not="AVERAGE AGE" x={170} y={480} genislik={280} boyut={96} />
      <VurguRozet t={t} bas={K(0, "43")} vurgu="≈43 g" not="PEANUT BUTTER A DAY" x={1745} y={250} genislik={300} boyut={84} />
      {hap(K(0, "carry on"), 1745, 500, "OR USUAL DIET", RENK.lacivert)}
      {hap(K(1, "risk of falls"), 1745, 620, "AT RISK OF FALLS", RENK.mercan)}
      <VurguRozet t={t} bas={K(1, "six months")} vurgu="6" not="MONTHS" x={145} y={710} genislik={220} boyut={90} renk={RENK.lacivert} />
    </>
  );
};

export default S33;
