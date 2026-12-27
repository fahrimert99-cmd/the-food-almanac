import React from "react";
import { ANTON, INTER, Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Kanıt gücü: temsili gösterge, ibre "weak" sözüyle zayıf uca gider
const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [ust, alt] = s.meta.baslik!.satirlar;
  const zayif = K(2, "weak");
  const a = eout(ilerle(t, K(1, "strength of evidence"), 0.6));
  const p = einout(ilerle(t, zayif - 0.5, 0.9));
  const ibre = 0.5 - p * 0.32;
  const aci = Math.PI * (1 - ibre);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(2, "unprocessed red meat")} capa={[500, 640]} konum={[330, 860]} metin="UNPROCESSED RED MEAT" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "2022 study")} />}
      <Not t={t} bas={K(0, "more cautious")} metin="Some are more cautious" x={1440} y={140} hiza="orta" boyut={40} agirlik={800} />
      <Baslik t={t} bas={zayif} metin={ust} x={1440} y={300} boyut={120} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "evidence")} metin={alt} x={1440} y={430} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
        <path d="M1220 760 A220 220 0 0 1 1660 760" fill="none" stroke={RENK.lacivert} strokeOpacity={0.18} strokeWidth={36} />
        <path d="M1220 760 A220 220 0 0 1 1330 569.5" fill="none" stroke={RENK.mercan} strokeWidth={36} opacity={0.35 + 0.65 * p} />
        <line x1={1440} y1={760} x2={1440 + 180 * Math.cos(aci)} y2={760 - 180 * Math.sin(aci)} stroke={RENK.lacivert} strokeWidth={10} strokeLinecap="round" />
        <circle cx={1440} cy={760} r={18} fill={RENK.lacivert} />
        <text x={1220} y={820} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 38, fill: RENK.mercan }}>WEAK</text>
        <text x={1660} y={820} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 38, fill: RENK.lacivert }}>STRONG</text>
        <text x={1440} y={815} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 20, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
      </svg>
      <Not t={t} bas={K(2, "heart disease")} metin="Link with heart disease" x={1440} y={865} hiza="orta" boyut={34} />
    </>
  );
};
export default S14;
