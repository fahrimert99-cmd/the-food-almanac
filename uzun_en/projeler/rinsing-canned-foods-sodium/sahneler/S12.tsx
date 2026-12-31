// Sahne 12 — toplam tasarruf, günlük sınıra oranı ve kalan sodyum.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const Serit: React.FC<{ y: number; a: number; dolu: number; renk: string; zemin: string; ust: string; alt: string }> = ({
  y, a, dolu, renk, zemin, ust, alt,
}) => (
  <div style={{ position: "absolute", left: 1350, top: y, width: 510, opacity: a, fontFamily: INTER, color: RENK.lacivert }}>
    <div style={{ fontWeight: 800, fontSize: 30, letterSpacing: 1.5 }}>{ust}</div>
    <div style={{ marginTop: 12, height: 56, borderRadius: 12, background: zemin, border: `3px solid ${RENK.lacivert}`, overflow: "hidden" }}>
      <div style={{ width: `${dolu * 100}%`, height: "100%", background: renk }} />
    </div>
    <div style={{ marginTop: 10, fontWeight: 600, fontSize: 28 }}>{alt}</div>
  </div>
);

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const t9 = K(1, "9 percent"), tYari = K(2, "more than half");
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1850])}>
        <Etiket t={t} bas={K(0, "half cup")} capa={[640, 300]} konum={[980, 210]} metin="RINSED BEANS" renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "about")} metin={b?.satirlar[0] ?? "ABOUT"} x={1605} y={160} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "208")} vurgu={b?.vurgu ?? "208 MG"} not={b?.not} x={1605} y={220} genislik={470} boyut={120} />
      <Serit y={500} a={eout(ilerle(t, t9 - 0.1, 0.4))} dolu={0.09 * eout(ilerle(t, t9, 0.9))} renk={RENK.koyuYesil} zemin="#FCF8EC"
        ust="≈ 9% OF DAILY LIMIT" alt="limit: 2,300 mg sodium" />
      <Serit y={720} a={eout(ilerle(t, tYari - 0.1, 0.4))} dolu={(295 / 503) * eout(ilerle(t, tYari, 0.9))} renk={RENK.mercan} zemin="#FCF8EC"
        ust="STILL THERE" alt="more than half of the sodium" />
    </>
  );
};

export default S12;
