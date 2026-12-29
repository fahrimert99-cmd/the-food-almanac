// Sahne 6: LDL parçacıkları ve damar duvarında plak (temsili kesit).
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cx = 1450, cy = 540, r = 180;
  const aD = eout(ilerle(t, K(1, "high levels") - 0.2, 0.6));
  const p = ilerle(t, K(1, "plaque"), 3.2);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Parcaciklar t={t} bas={K(0, "carry")} kaynak={[960, 290]} hedef={[470, 600]} adet={28} aralik={0.11} kavis={-20} yayilma={90}
          hedefYayilma={150} boyut={8} renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "LDL particles")} capa={[500, 700]} konum={[760, 880]} metin="LDL PARTICLES" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={0.1} metin="LDL" x={cx} y={170} boyut={150} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(2, "your doctor")} metin="the cholesterol doctors watch" x={cx} y={270} hiza="orta" genislik={700} boyut={36} agirlik={800} renk={RENK.koyuYesil} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={aD}>
        <circle cx={cx} cy={cy} r={r} fill="#E7B7A6" stroke={RENK.murekkep} strokeWidth={6} />
        {/* plak duvardan içe büyür, açık kanal daralır */}
        <circle cx={cx} cy={cy} r={r - 26} fill="#E2B54A" stroke={RENK.murekkep} strokeWidth={4} />
        <circle cx={cx} cy={cy - 52 * p} r={r - 28 - 76 * p} fill="#FBF8F1" stroke={RENK.murekkep} strokeWidth={3} />
      </svg>
      <div style={{ position: "absolute", left: cx, transform: "translateX(-50%)", top: cy + r + 14, opacity: aD, whiteSpace: "nowrap", fontFamily: INTER,
        fontWeight: 700, fontSize: 22, letterSpacing: 3, color: RENK.gri }}>PLAQUE IN ARTERY WALL · ILLUSTRATIVE</div>
      {[
        { m: "HEART ATTACK", x: 1310, bas: K(1, "heart attack") },
        { m: "STROKE", x: 1640, bas: K(1, "stroke") },
      ].map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.m} style={{ position: "absolute", left: h.x, top: 830, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
            whiteSpace: "nowrap", background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "12px 28px", fontFamily: INTER,
            fontWeight: 800, fontSize: 30, letterSpacing: 1.5 }}>{h.m}</div>
        );
      })}
    </>
  );
};

export default S06;
