// Sahne 12 — 2011 derlemesi: beslenmede 6 kata kadar artış, kanda anlamlı değişim yok (temsili çubuklar).
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const TABAN = 790;

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tDiet = K(1, "raising"), tAlti = K(1, "six-fold"), tYok = K(1, "did not"), tAra = K(1, "arachidonic");
  const a1 = eout(ilerle(t, tDiet, 0.5)), a2 = eout(ilerle(t, tYok, 0.5));
  const h1 = 58 + (348 - 58) * einout(ilerle(t, tAlti, 1.0));
  const [sc, al] = pop(t, K(1, "significantly change"), 0.55);
  const ad = (x: number, a: number, m: string, alt: string) => (
    <div style={{ position: "absolute", left: x - 200, width: 400, top: TABAN + 16, textAlign: "center", opacity: a, fontFamily: INTER,
      fontWeight: 800, color: RENK.lacivert, lineHeight: 1.25 }}>
      <div style={{ fontSize: 30 }}>{m}</div>
      <div style={{ fontSize: 24, color: RENK.gri }}>{alt}</div>
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(1, "blood samples")} capa={[270, 560]} konum={[200, 240]} metin="BLOOD SAMPLES" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "2011")} />}
      <Baslik t={t} bas={K(0, "logical") - 0.2} bitis={tDiet - 0.3} metin="SOUNDS LOGICAL." x={1440} y={420} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tAlti - 0.1} metin={b.satirlar[0]} x={1440} y={180} boyut={112} renk={RENK.altin} hiza="orta" />
      <Baslik t={t} bas={tAlti + 0.2} metin={b.satirlar[1]} x={1440} y={305} boyut={72} renk={RENK.lacivert} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={1070} x2={1850} y1={TABAN} y2={TABAN} stroke={RENK.murekkep} strokeWidth={4} opacity={a1} />
        <rect x={1180} y={TABAN - h1} width={160} height={h1} rx={8} fill={RENK.altin} opacity={a1} />
        <rect x={1580} y={TABAN - 130} width={160} height={130} rx={8} fill={RENK.mercan} opacity={a2} />
        <line x1={1555} x2={1765} y1={TABAN - 130} y2={TABAN - 130} stroke={RENK.lacivert} strokeWidth={4} strokeDasharray="12 9" opacity={a2} />
      </svg>
      {ad(1260, a1, "LINOLEIC ACID", "in the diet")}
      {ad(1660, eout(ilerle(t, tAra - 0.1, 0.5)), "ARACHIDONIC ACID", "in blood samples")}
      <div style={{ position: "absolute", left: 1660, top: 500, width: 300, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        background: RENK.kagitAcik, border: `4px solid ${RENK.lacivert}`, borderRadius: 24, padding: "14px 10px", textAlign: "center",
        fontFamily: INTER, fontWeight: 800, fontSize: 28, lineHeight: 1.25, color: RENK.lacivert }}>NO SIGNIFICANT CHANGE</div>
      <Not t={t} bas={tDiet} metin="ILLUSTRATIVE" x={1850} y={908} hiza="sag" boyut={22} renk={RENK.gri} agirlik={800} />
    </>
  );
};

export default S12;
