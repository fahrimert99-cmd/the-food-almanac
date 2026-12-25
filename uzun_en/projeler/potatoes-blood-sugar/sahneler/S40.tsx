// Sahne 40 — fırında: aynı çeşitler 82–94; "kendiliğinden hafif" değil.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gx = (v: number) => 1310 + v * 5.3;
  const aO = eout(ilerle(t, 0.4, 0.5));
  const pB = eout(ilerle(t, K(0, "82"), 0.8));
  const aH = eout(ilerle(t, K(1, "high"), 0.4));
  const [sc, al] = pop(t, K(1, "automatically"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={0.15} metin="BAKED SWEET POTATO" capa={[760, 620]} renk={RENK.koyuYesil} konum={[620, 1000 - 90]} />
      </Kamera>
      <BaslikBlok t={t} bas={0.1} satirlar={s.meta.baslik!.satirlar} x={1575} y={230} boyut={140} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "82")} vurgu={s.meta.baslik!.vurgu!} not="glycemic index · same varieties" x={1575} y={350} genislik={500} boyut={150} renk={RENK.mercan} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aO }}>
        <line x1={gx(0)} x2={gx(100)} y1={690} y2={690} stroke={RENK.murekkep} strokeOpacity={0.25} strokeWidth={22} strokeLinecap="round" />
        <line x1={gx(41)} x2={gx(50)} y1={690} y2={690} stroke={RENK.yesil} strokeWidth={34} />
        <line x1={gx(82)} x2={gx(82 + 12 * pB)} y1={690} y2={690} stroke={RENK.mercan} strokeWidth={34} opacity={pB > 0 ? 1 : 0} />
        {[0, 50, 100].map((v) => (
          <text key={v} x={gx(v)} y={742} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 28, fill: RENK.lacivert }}>{v}</text>
        ))}
        <text x={gx(45.5)} y={652} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.koyuYesil }}>BOILED</text>
        <text x={gx(88)} y={652} textAnchor="middle" opacity={pB} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.mercan }}>BAKED</text>
        <text x={gx(88)} y={790} textAnchor="middle" opacity={aH} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, fill: RENK.mercan }}>HIGH</text>
      </svg>
      <div style={{ position: "absolute", left: 1575, top: 830, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30 }}>
        SWEET ≠ AUTOMATICALLY GENTLE
      </div>
    </>
  );
};

export default S40;
