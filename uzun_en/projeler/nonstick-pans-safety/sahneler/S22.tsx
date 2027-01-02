// Sahne 22 — FDA hâlâ izin veriyor: PFAS geçişi "ihmal edilebilir"; açıklaması yüksek ısıda üretim.
import React from "react";
import { ANTON, Etiket, Hap, INTER, Kamera, KaynakEtiketi, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, kis, pop, random, sol } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYetki = K(0, "authorizes"), tKap = K(0, "coatings"), tAz = K(0, "negligible"), tGoc = K(0, "migrate");
  const tAcik = K(1, "explanation"), tIsi = K(1, "very high heat"), tUcar = K(1, "drives off"), tMol = K(1, "small molecules");
  const [sy, ay] = pop(t, tYetki, 0.55);
  const [sa, aa] = pop(t, tAz, 0.55);
  const p2 = eout(ilerle(t, tAcik - 0.15, 0.6));
  const isi = eout(ilerle(t, tIsi, 0.7));
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1790])}>
        <Etiket t={t} bas={tKap} bitis={tAcik - 0.3} capa={[372, 440]} konum={[300, 220]} metin="THE COATINGS" renk={RENK.altin} />
        {/* çok az sayıda parçacık kaplamadan yemeğe */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {[0, 1, 2].map((i) => {
            const u = ilerle(t, tGoc + i * 0.35, 1.5);
            if (u <= 0 || t > tAcik) return null;
            const x0 = 430 + i * 300, y0 = i === 1 ? 360 : 420;
            const x = x0 + (i === 2 ? -90 : 70) * u, y = y0 + 190 * u;
            return <circle key={i} cx={x} cy={y} r={11} fill={RENK.altin} stroke="#fff" strokeWidth={4} opacity={Math.min(1, u * 4)} />;
          })}
        </svg>
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? "US FDA"} />
      <div style={{ position: "absolute", left: 1690, top: 200, transform: `translate(-50%, 0) scale(${sy})`, opacity: ay * sol(t, tAcik - 0.3), fontFamily: ANTON,
        fontSize: 76, lineHeight: 1.15, textAlign: "center", color: RENK.lacivert, whiteSpace: "nowrap" }}>STILL<br /><span style={{ color: RENK.koyuYesil }}>AUTHORIZED</span></div>
      <div style={{ position: "absolute", left: 1470, top: 790, transform: `translate(-50%, 0) scale(${sa})`, opacity: aa * sol(t, tAcik - 0.3) }}>
        <Hap metin="NEGLIGIBLE PFAS MIGRATION" renk={RENK.altin} boyut={30} />
      </div>
      {/* 2. cümle: üretimde yüksek ısı küçük molekülleri uçurur (şematik) */}
      <Panel a={p2} taraf="sag" genislik={900} opak={0.97} />
      {p2 > 0 && (
        <>
          <div style={{ position: "absolute", left: 1480, top: 150, transform: "translate(-50%, 0)", opacity: p2, fontFamily: INTER, fontWeight: 800,
            fontSize: 30, letterSpacing: 4, color: RENK.altin, whiteSpace: "nowrap" }}>THE FDA'S EXPLANATION</div>
          <div style={{ position: "absolute", left: 1480, top: 205, transform: "translate(-50%, 0)", opacity: isi, fontFamily: ANTON, fontSize: 66,
            color: RENK.mercan, whiteSpace: "nowrap" }}>VERY HIGH HEAT</div>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: p2 }}>
            <rect x={1220} y={700} width={520} height={46} rx={12} fill="#4A4540" />
            <text x={1480} y={791} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 3, fill: RENK.lacivert }}>COATING AT MANUFACTURING</text>
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M ${1250 + i * 58} 830 q 16 16 0 32 q -16 16 0 32`} fill="none" stroke={RENK.mercan} strokeWidth={6} strokeLinecap="round"
                opacity={isi * (0.6 + 0.4 * Math.sin(t * 6 + i))} />
            ))}
            {Array.from({ length: 22 }, (_, i) => {
              const r = random(`m${i}`), r2 = random(`n${i}`);
              const u = eout(kis((t - tUcar - r * 1.2) / 2.2));
              const kalir = i % 11 === 0; // neredeyse hepsi uçar
              const x = 1245 + (i % 11) * 47 + (kalir ? 0 : (r2 - 0.5) * 70 * u);
              const y = 676 - (i < 11 ? 0 : 30) - (kalir ? 0 : u * (170 + 90 * r));
              return <circle key={i} cx={x} cy={kalir && i >= 11 ? 676 : y} r={11} fill={RENK.altin} stroke={RENK.murekkep} strokeWidth={2}
                opacity={kalir ? 1 : 1 - 0.75 * u} />;
            })}
          </svg>
          <div style={{ position: "absolute", left: 1480, top: 300, transform: "translate(-50%, 0)", opacity: eout(ilerle(t, tMol, 0.5)) }}>
            <Hap metin="SMALL MOLECULES DRIVEN OFF" renk={RENK.altin} boyut={28} />
          </div>
          <div style={{ position: "absolute", left: 1760, top: 900, transform: "translate(-100%, 0)", opacity: p2, fontFamily: INTER, fontWeight: 700,
            fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
        </>
      )}
    </>
  );
};

export default S22;
