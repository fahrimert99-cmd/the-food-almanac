// Sahne 6 — kim katıldı: 20 gönüllü, 10+10, ortalama 26; laboratuvarda kontrollü uyku.
import React from "react";
import { Kamera, KaynakEtiketi, RENK, SP, VurguRozet, INTER, Baslik, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const KisiSvg: React.FC<{ x: number; y: number; renk: string; a: number; sc: number }> = ({ x, y, renk, a, sc }) => (
  <g transform={`translate(${x} ${y}) scale(${sc})`} opacity={a} fill={renk}>
    <circle cx={0} cy={-30} r={14} />
    <path d="M -22 24 C -22 -20 22 -20 22 24 Z" />
  </g>
);

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.2;
  const tErkek = K(0, "ten men"), tKadin = K(0, "ten women");
  const pUst = eout(ilerle(t, K(0, "20 healthy") - 0.3, 0.5)) * sol(t, cikis);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [90, 50, 1740])} />
      {/* üst bölge: katılımcılar */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: pUst,
        background: "linear-gradient(to bottom, rgba(246,243,236,0.97) 0%, rgba(246,243,236,0.95) 36%, rgba(246,243,236,0) 52%)" }} />
      <div style={{ opacity: sol(t, cikis) }}>
        <Baslik t={t} bas={K(0, "20 healthy")} metin="20 HEALTHY VOLUNTEERS" x={70} y={200} boyut={70} renk={RENK.koyuYesil} />
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 20 }, (_, i) => {
          const erkek = i < 10;
          const bas = (erkek ? tErkek : tKadin) + (i % 10) * 0.04;
          const [sc, al] = pop(t, bas, 0.4);
          return <KisiSvg key={i} x={100 + i * 54 + (erkek ? 0 : 40)} y={310} renk={erkek ? RENK.lacivert : RENK.altin} sc={sc} a={al * sol(t, cikis)} />;
        })}
      </svg>
      <div style={{ opacity: sol(t, cikis) }}>
        <Baslik t={t} bas={tErkek} metin="10 MEN" x={343} y={390} boyut={34} renk={RENK.lacivert} hiza="orta" font="inter" />
        <Baslik t={t} bas={tKadin} metin="10 WOMEN" x={923} y={390} boyut={34} renk={RENK.altin} hiza="orta" font="inter" />
      </div>
      <VurguRozet t={t} bas={K(0, "average age")} bitis={cikis} vurgu="26" not="average age" x={1540} y={170} genislik={300} />
      {/* ikinci cümle: kontrol edilenler */}
      <Baslik t={t} bas={K(1, "in the laboratory")} metin="SLEPT IN THE LAB" x={70} y={180} boyut={84} renk={RENK.lacivert} />
      {(["meals", "lights", "bedtime"] as const).map((m, k) => {
        const [sc, al] = pop(t, K(1, m), 0.5);
        return (
          <div key={m} style={{ position: "absolute", left: 70 + k * 210, top: 250, width: 190, textAlign: "center", transform: `scale(${sc})`,
            opacity: al, background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "10px 0",
            fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.murekkep }}>{m.toUpperCase()}</div>
        );
      })}
      <KaynakEtiketi t={t} metin="Johns Hopkins-linked team" bas={K(0, "Johns Hopkins")} bitis={cikis} />
    </>
  );
};

export default S06;
