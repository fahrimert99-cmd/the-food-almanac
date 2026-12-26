// Sahne 19 — 97 yetişkin, beşer gün kafein ya da plasebo, sonra taze doz.
import React from "react";
import { ANTON, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ortalanmış, yaylanarak gelen hap.
const P: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.altin, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t97 = K(0, "97"), tCap = K(0, "caffeine capsules"), tFive = K(0, "five days"), tDose = K(0, "fresh dose");
  const tUp = K(1, "still went up"), tHeavy = K(1, "several days");
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        {/* göstergedeki bozuk rakamlar temiz kadranla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={1673} cy={626} rx={62} ry={52} fill="#F4F2E8" stroke="#55564f" strokeWidth={2} />
          {Array.from({ length: 11 }, (_, i) => {
            const a = Math.PI * (0.8 + i * 0.14);
            return <line key={i} x1={1673 + 48 * Math.cos(a)} y1={626 + 40 * Math.sin(a)} x2={1673 + 57 * Math.cos(a)}
              y2={626 + 48 * Math.sin(a)} stroke="#33342f" strokeWidth={3} />;
          })}
          <line x1={1673} y1={626} x2={1648} y2={662} stroke="#222" strokeWidth={5} strokeLinecap="round" />
          <circle cx={1673} cy={626} r={8} fill="#333" />
        </svg>
        <Etiket t={t} bas={tCap} metin="CAFFEINE OR PLACEBO" capa={[560, 760]} konum={[290, 470]} renk={RENK.altin} />
        <P t={t} bas={tDose} metin="FRESH DOSE IN THE LAB" x={1150} y={170} renk={RENK.lacivert} />
        <Etiket t={t} bas={tUp} metin="STILL WENT UP" capa={[1673, 626]} konum={[1665, 430]} renk={RENK.mercan} boyut={34} />
      </Kamera>
      <VurguRozet t={t} bas={t97} vurgu="97" not="healthy adults" x={1620} y={130} boyut={120} genislik={340} />
      {[1, 2, 3, 4, 5].map((g) => {
        const [sc, al] = pop(t, tFive + (g - 1) * 0.12, 0.4);
        return (
          <div key={g} style={{ position: "absolute", left: 70 + (g - 1) * 88, top: 180, width: 72, height: 72, borderRadius: "50%",
            background: RENK.lacivert, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: ANTON, fontSize: 38, opacity: al, transform: `scale(${sc})`, border: `3px solid ${RENK.kagitAcik}` }}>{g}</div>
        );
      })}
      <P t={t} bas={tFive + 0.5} metin="DAYS AT A TIME" x={286} y={300} />
      <P t={t} bas={tHeavy} metin="AFTER SEVERAL HEAVY DAYS" x={960} y={915} renk={RENK.mercan} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={c[0].bas + 0.1} />}
    </>
  );
};

export default S19;
