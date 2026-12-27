import React from "react";
import { ANTON, INTER, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// Temsili damar kesiti: iç boşluk daralır
const Damar: React.FC<{ t: number; bas: number; dar: number }> = ({ t, bas, dar }) => {
  const a = eout(ilerle(t, bas, 0.5));
  if (a <= 0) return null;
  const p = eout(ilerle(t, dar, 1.2));
  return (
    <div style={{ position: "absolute", left: 1500, top: 120, width: 360, opacity: a, background: "#FCF8EC", borderRadius: 26,
      border: `4px solid ${RENK.lacivert}`, textAlign: "center", padding: "14px 0 16px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <svg width={200} height={200} viewBox="-100 -100 200 200">
        <circle r={92} fill="#CC5842" />
        <circle r={74} fill="#E8C66A" />
        <ellipse cx={p * 14} cy={p * 10} rx={74 - p * 46} ry={74 - p * 50} fill="#8E2F25" />
      </svg>
      <div style={{ fontFamily: ANTON, fontSize: 34, color: RENK.lacivert }}>HEART ARTERY</div>
      <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 20, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
    </div>
  );
};

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const poultry = K(2, "Poultry");
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(1, "both kinds of meat")} capa={[1140, 540]} konum={[1520, 850]} metin="RED MEAT: LINKED" renk={RENK.altin} />
        <Etiket t={t} bas={poultry} capa={[690, 440]} konum={[300, 250]} metin="POULTRY: NOT LINKED" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "later analysis")} />}
      <VurguRozet t={t} bas={K(0, "one point four million")} vurgu="≈1.4M" not="people pooled" x={960} y={60} genislik={340} boyut={84} />
      <Hap metin="PROCESSED MEAT: LINKED" renk={RENK.mercan} style={{ position: "absolute", left: 90, top: 830, opacity: eout(ilerle(t, K(1, "both kinds of meat") + 0.3, 0.5)) * sol(t, 1e9) }} />
      <Damar t={t} bas={K(1, "ischemic heart disease")} dar={K(1, "narrowed heart arteries")} />
    </>
  );
};
export default S10;
