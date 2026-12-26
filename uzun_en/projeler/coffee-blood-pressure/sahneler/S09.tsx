// Sahne 9 — +8 / +6, en az üç saat, 142 → 150. Görseldeki saat kadranı bozuk; temiz kadran çizilir.
import React from "react";
import { ANTON, BaslikBlok, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, einout, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const CX = 787, CY = 588, RX = 163, RY = 172;
const nokta = (saat: number, k: number) => {
  const a = (saat / 12) * Math.PI * 2;
  return [CX + Math.sin(a) * RX * k, CY - Math.cos(a) * RY * k];
};

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tIlk = K(1, "first hour"), tUc = K(1, "three hours"), tSon = K(2, "usual reading");
  const saat = einout(ilerle(t, tIlk, 0.6)) + 2 * einout(ilerle(t, tUc - 0.4, 1.0));
  const dilim = Array.from({ length: 31 }, (_, i) => nokta((saat * i) / 30, 0.74).join(",")).join(" ");
  const [ak, yk] = [nokta(saat, 0.5), nokta((saat % 1) * 12, 0.74)];
  const eski = sol(t, tSon - 0.35);
  const [s1, a1] = pop(t, K(2, "142"), 0.5);
  const [s2, a2] = pop(t, K(2, "150"), 0.55);
  const ok = eout(ilerle(t, K(2, "sit near"), 0.6));
  const kutu = (renk: string): React.CSSProperties => ({ position: "absolute", left: 1500, width: 400, textAlign: "center",
    background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, fontFamily: ANTON, fontSize: 130, lineHeight: 1.2,
    color: renk, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" });
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1780])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="#F8F1DF" />
          {saat > 0.01 && <polygon points={`${CX},${CY} ${dilim}`} fill={RENK.altin} opacity={0.35} />}
          {Array.from({ length: 12 }, (_, i) => {
            const p = nokta(i, 0.93), q = nokta(i, i % 3 ? 0.83 : 0.77);
            return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={RENK.murekkep} strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" />;
          })}
          <line x1={CX} y1={CY} x2={ak[0]} y2={ak[1]} stroke={RENK.murekkep} strokeWidth={11} strokeLinecap="round" />
          <line x1={CX} y1={CY} x2={yk[0]} y2={yk[1]} stroke={RENK.murekkep} strokeWidth={6} strokeLinecap="round" />
          <circle cx={CX} cy={CY} r={12} fill={RENK.murekkep} />
        </svg>
      </Kamera>
      <KaynakEtiketi t={t} metin="Mesas et al. · Am J Clin Nutr · 2011" />
      <VurguRozet t={t} bas={K(0, "about eight")} vurgu={b.vurgu!} not={b.not} x={1500} y={170} genislik={560} boyut={120} bitis={tSon - 0.35} />
      {eski > 0 && <Not t={t} bas={tIlk} bitis={tSon - 0.35} metin="Rise starts within the first hour" x={1500} y={440} hiza="orta" genislik={640} boyut={34} />}
      <BaslikBlok t={t} bas={K(1, "at least")} bitis={tSon - 0.35} satirlar={b.satirlar} x={1500} y={590} boyut={120} hiza="orta" />
      <Not t={t} bas={tSon} metin="USUAL READING" x={1500} y={150} hiza="orta" genislik={600} boyut={36} agirlik={800} />
      <div style={{ ...kutu(RENK.lacivert), top: 210, transform: `translateX(-50%) scale(${s1})`, opacity: a1, left: 1500 }}>142</div>
      <div style={{ position: "absolute", left: 1491, top: 392, width: 18, height: 80 * ok, background: RENK.altin }} />
      <div style={{ position: "absolute", left: 1470, top: 392 + 80 * ok, opacity: ok, borderLeft: "30px solid transparent",
        borderRight: "30px solid transparent", borderTop: `34px solid ${RENK.altin}` }} />
      <div style={{ ...kutu(RENK.mercan), top: 525, transform: `translateX(-50%) scale(${s2})`, opacity: a2 }}>≈ 150</div>
      <Not t={t} bas={K(2, "for part")} metin="for part of your morning" x={1500} y={725} hiza="orta" genislik={600} boyut={38} />
    </>
  );
};

export default S09;
