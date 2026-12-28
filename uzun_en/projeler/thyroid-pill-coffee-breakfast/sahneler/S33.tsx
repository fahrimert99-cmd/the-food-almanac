// Sahne 33 — omeprazol: 10 hasta simgesi, doz rozeti, reçetesiz satış uyarısı (sağ panel).
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHasta = K(0, "all ten"), tTsh = K(0, "TSH rise"), tDoz = K(1, "37"), tGeri = K(1, "reversed");
  const tRecete = K(2, "without a prescription"), tUnut = K(2, "easy to forget");
  const son = K(2, "Omeprazole") - 0.2;
  const [sr, ar] = pop(t, tRecete, 0.5);
  const [su, au] = pop(t, tUnut, 0.5);
  const hap = (sc: number, a: number, top: number, renk: string, metin: string) => (
    <div style={{ position: "absolute", left: 1530, top, transform: `translate(-50%,0) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "16px 36px", fontFamily: INTER,
      fontWeight: 800, fontSize: 34, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{metin}</div>
  );
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [30, 30, 1800])}>
        <Etiket t={t} bas={K(0, "omeprazole")} capa={[655, 795]} konum={[330, 890]} metin="OMEPRAZOLE" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={820} />
      <BaslikBlok t={t} bas={K(0, "Italian")} satirlar={s.meta.baslik!.satirlar} x={1530} y={200} boyut={100} hiza="orta" />
      <Not t={t} bas={K(0, "Italian") + 0.3} metin={s.meta.baslik!.not!} x={1530} y={262} hiza="orta" genislik={600} />
      {/* on hasta: TSH yükselince mercan olur, doz artınca yeşile döner */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 10 }, (_, i) => {
          const [sc, a] = pop(t, tHasta + i * 0.07, 0.4);
          const x = 1330 + (i % 5) * 100, y = 390 + Math.floor(i / 5) * 120;
          const renk = t >= tGeri + i * 0.04 ? RENK.yesil : t >= tTsh ? RENK.mercan : RENK.lacivert;
          return (
            <g key={i} opacity={a * sol(t, son)} transform={`translate(${x} ${y}) scale(${sc})`} fill={renk}>
              <circle cy={-28} r={18} />
              <path d="M -30 42 C -30 -18 30 -18 30 42 Z" />
            </g>
          );
        })}
      </svg>
      <VurguRozet t={t} bas={tTsh} bitis={K(1, "Raising")} vurgu="TSH ↑" x={1530} y={610} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "Raising")} bitis={son} vurgu="≈ +37%" not="THYROID DOSE" x={1530} y={610} renk={RENK.yesil} genislik={440} />
      {hap(sr, ar, 470, RENK.altin, "SOLD WITHOUT PRESCRIPTION")}
      {hap(su, au, 610, RENK.mercan, "EASY TO FORGET TO MENTION")}
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S33;
