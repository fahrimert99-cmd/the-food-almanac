// Sahne 29 — bir ölçek: 10–30 g, ürüne göre.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAralik = K(0, "10 to");
  const tTub = K(1, "check your");
  const [sc, al] = pop(t, tTub, 0.5);
  // 10–30 aralık cetveli (0–40 g ölçeği)
  const x = (g: number) => 1040 + (g / 40) * 760;
  const p = eout(ilerle(t, tAralik, 1.0));
  const a = eout(ilerle(t, tAralik - 0.2, 0.4));
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [40, 70, 1740])}>
        <Etiket renk={RENK.koyuYesil} t={t} bas={K(0, "protein powder")} metin="PROTEIN POWDER" capa={[330, 460]} konum={[520, 280]} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "one scoop")} metin="ONE SCOOP" x={1420} y={230} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={tAralik} vurgu="10–30 g" not="protein, depending on the product" x={1420} y={340} genislik={660} boyut={140} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a * sol(t, 1e9) }}>
        <line x1={x(0)} x2={x(40)} y1={700} y2={700} stroke={RENK.murekkep} strokeWidth={4} />
        <rect x={x(10)} y={680} width={(x(30) - x(10)) * p} height={40} rx={10} fill={RENK.altin} />
        {[0, 10, 20, 30, 40].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={690} y2={730} stroke={RENK.murekkep} strokeWidth={3} />
            <text x={x(g)} y={772} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>{g} g</text>
          </g>
        ))}
      </svg>
      <div style={{ position: "absolute", left: 1420, top: 800, transform: "translateX(-50%)", whiteSpace: "nowrap",
        opacity: eout(ilerle(t, K(1, "wide range"), 0.4)), fontFamily: ANTON, fontSize: 64, color: RENK.koyuYesil }}>A WIDE RANGE</div>
      <div style={{ position: "absolute", left: 1420, top: 890, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "10px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5 }}>CHECK YOUR TUB</div>
    </>
  );
};

export default S29;
