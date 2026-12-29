import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani,
  pop } from "../kutuphane";

// Sepetteki paketler solda; sağda günlük değer yüzdesi cetveli (%5 düşük, %20 yüksek)
const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const x0 = 1100, x1 = 1820, y = 660;
  const xs = (v: number) => x0 + (v / 25) * (x1 - x0);
  const aC = eout(ilerle(t, K(1, "daily value") - 0.2, 0.6));
  const uclar = [
    { v: 5, bas: K(1, "5 percent"), ad: "LOW", alt: "or less", renk: RENK.yesil, a: 0, b: 5 },
    { v: 20, bas: K(1, "20 percent"), ad: "HIGH", alt: "per serving", renk: RENK.mercan, a: 20, b: 25 },
  ];
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1780])}>
        <Etiket t={t} bas={K(0, "Brands")} capa={[380, 420]} konum={[150, 215]} metin="BRAND A" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "compare")} capa={[750, 420]} konum={[975, 215]} metin="BRAND B" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "compare labels")} satirlar={s.meta.baslik!.satirlar} x={1460} y={210} boyut={130} hiza="orta" />
      <KaynakEtiketi t={t} bas={K(1, "Food and Drug")} metin="U.S. Food and Drug Administration" />
      <div style={{ position: "absolute", left: x0, width: x1 - x0, top: y - 190, textAlign: "center", opacity: aC, fontFamily: INTER,
        fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>% daily value per serving</div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect x={x0} y={y - 22} width={x1 - x0} height={44} rx={22} fill="#E4DDCB" opacity={aC} />
        {uclar.map((u) => {
          const p = eout(ilerle(t, u.bas, 0.6));
          return p > 0 ? (
            <g key={u.ad} opacity={p}>
              <rect x={xs(u.a)} y={y - 22} width={(xs(u.b) - xs(u.a)) * p} height={44} rx={22} fill={u.renk} />
              <line x1={xs(u.v)} x2={xs(u.v)} y1={y - 48} y2={y + 48} stroke={RENK.murekkep} strokeWidth={5} />
            </g>
          ) : null;
        })}
      </svg>
      {uclar.map((u) => {
        const [sc, al] = pop(t, u.bas, 0.5);
        return (
          <div key={u.ad} style={{ position: "absolute", left: xs(u.v), top: y - 132, transform: `translate(-50%, 0) scale(${sc})`,
            opacity: al, textAlign: "center", whiteSpace: "nowrap" }}>
            <div style={{ fontFamily: ANTON, fontSize: 64, lineHeight: "76px", color: u.renk }}>{u.v}%</div>
            <div style={{ marginTop: 116, fontFamily: ANTON, fontSize: 54, lineHeight: "64px", color: u.renk }}>{u.ad}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert }}>{u.alt}</div>
          </div>
        );
      })}
    </>
  );
};

export default S35;
