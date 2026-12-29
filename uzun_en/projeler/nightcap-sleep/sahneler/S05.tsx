// Sahne 5: uyku laboratuvarı: alkol / maden suyu ve beyin dalgaları.
import React from "react";
import { Etiket, IkonYol, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, ilerle, eout, pop, sol } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDalga = K(1, "brain waves");
  const kartBitis = c[1].bas - 0.2;
  const KARTLAR = [
    { bas: K(0, "moderate dose"), ust: "ONE OCCASION", ad: "ALCOHOL", renk: RENK.altin },
    { bas: K(0, "mineral water"), ust: "ANOTHER", ad: "MINERAL WATER", renk: RENK.yesil },
  ];
  // şematik EEG çizgisi
  const p = eout(ilerle(t, tDalga, 2.6));
  const nokta = Array.from({ length: Math.max(2, Math.round(160 * p)) }, (_, i) => {
    const u = i / 159;
    const y = 250 + Math.sin(u * 62) * 30 * Math.sin(u * 9) + Math.sin(u * 190) * 9;
    return `${(980 + u * 780).toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const pD = eout(ilerle(t, tDalga - 0.1, 0.4));
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [100, 80, 1700])}>
        {/* sağ alttaki imza zemin rengiyle örtülür */}
        <div style={{ position: "absolute", left: 1648, top: 976, width: 94, height: 42,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #E6E0D0 0%, #E6E0D0 72%, rgba(230,224,208,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "healthy men")} capa={[610, 560]} konum={[700, 300]} metin="10 HEALTHY MEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "sleep lab")} capa={[260, 640]} konum={[330, 420]} metin="SLEEP LAB" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "average age")} bitis={kartBitis} vurgu="≈62" not="average age" x={230} y={140} boyut={70} genislik={260} />
      {KARTLAR.map((k, i) => {
        const [sc, al] = pop(t, k.bas, 0.55);
        const a = al * sol(t, kartBitis);
        return a > 0 ? (
          <div key={k.ad} style={{ position: "absolute", left: 1220 + i * 440, top: 130, width: 390, padding: "18px 0 24px", opacity: a,
            transform: `translateX(-50%) scale(${sc})`, textAlign: "center", background: "#FCF8EC", border: `5px solid ${k.renk}`,
            borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.2)", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
            <div style={{ fontSize: 24, letterSpacing: 4, color: k.renk }}>{k.ust}</div>
            <div style={{ fontSize: 40, marginTop: 8 }}>{k.ad}</div>
          </div>
        ) : null;
      })}
      {pD > 0 && (
        <>
          <div style={{ position: "absolute", left: 940, top: 110, width: 860, height: 250, borderRadius: 26, background: "#FCF8EC",
            border: `4px solid ${RENK.lacivert}`, opacity: pD }} />
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: pD }}>
            <polyline points={nokta} fill="none" stroke={RENK.koyuYesil} strokeWidth={5} strokeLinejoin="round" />
          </svg>
          <div style={{ position: "absolute", left: 980, top: 132, opacity: pD, display: "flex", gap: 12, alignItems: "center",
            fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, letterSpacing: 2 }}>
            <IkonYol ad="saat" boyut={34} renk={RENK.lacivert} />BRAIN WAVES, ALL NIGHT
          </div>
          <div style={{ position: "absolute", left: 1580, top: 318, opacity: pD, fontFamily: INTER, fontWeight: 800, fontSize: 20,
            letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
        </>
      )}
    </>
  );
};

export default S05;
