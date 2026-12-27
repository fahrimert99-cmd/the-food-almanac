// Sahne 13 — saat: beş yıl bekleyiş ve neyin sayıldığı.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, Liste, Panel, RENK, SP, einout, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBes = K(0, "almost five years"), tInme = K(1, "stroke"), tAy = K(1, "The main");
  // akreple yelkovan bekleme boyunca döner
  const don = einout(ilerle(t, K(0, "waited"), 3.2)) * 360 * 5;
  const aYil = eout(ilerle(t, tBes, 0.5));
  const aP = eout(ilerle(t, tAy - 0.2, 0.6));
  const ibre = (aci: number, boy: number, kalin: number) => (
    <line x1={971} y1={361} x2={971 + Math.sin((aci * Math.PI) / 180) * boy} y2={361 - Math.cos((aci * Math.PI) / 180) * boy}
      stroke={RENK.murekkep} strokeWidth={kalin} strokeLinecap="round" />
  );
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1820])}>
        {/* bozuk Roma rakamları temiz bir kadranla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={971} cy={361} r={211} fill="#F8F4E6" stroke={RENK.murekkep} strokeWidth={4} />
          {Array.from({ length: 60 }, (_, i) => {
            const a = (i * 6 * Math.PI) / 180, uzun = i % 5 === 0;
            const r0 = uzun ? 165 : 186;
            return <line key={i} x1={971 + Math.sin(a) * r0} y1={361 - Math.cos(a) * r0} x2={971 + Math.sin(a) * 196}
              y2={361 - Math.cos(a) * 196} stroke={RENK.murekkep} strokeWidth={uzun ? 8 : 2} />;
          })}
          {ibre(60 + don, 160, 8)}
          {ibre(105 + don / 12, 100, 13)}
          <circle cx={971} cy={361} r={14} fill={RENK.murekkep} />
        </svg>
        <Etiket t={t} bas={0.4} capa={[600, 800]} konum={[420, 540]} renk={RENK.yesil} metin="SALT" bitis={tAy - 0.4} />
      </Kamera>
      <div style={{ position: "absolute", left: 80, top: 170, opacity: aYil * (1 - aP), transform: `translateY(${(1 - aYil) * 20}px)`,
        fontFamily: ANTON, color: RENK.koyuYesil, lineHeight: 1.1 }}>
        <div style={{ fontSize: 44, color: RENK.lacivert }}>ALMOST</div>
        <div style={{ fontSize: 120 }}>5 YEARS</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>on average</div>
      </div>
      <Panel a={aP} taraf="sag" genislik={690} opak={0.97} />
      <div style={{ position: "absolute", left: 1324, top: 190, opacity: aP, fontFamily: INTER, fontWeight: 800, fontSize: 30,
        letterSpacing: 6, color: RENK.altin }}>WHAT THEY COUNTED</div>
      <div style={{ position: "absolute", left: 1320, top: 250, opacity: eout(ilerle(t, tInme, 0.4)), fontFamily: ANTON, fontSize: 130,
        color: RENK.koyuYesil }}>STROKE</div>
      <div style={{ position: "absolute", left: 1326, top: 420, opacity: eout(ilerle(t, tInme + 0.1, 0.4)), fontFamily: INTER,
        fontWeight: 800, fontSize: 28, color: RENK.gri }}>the main outcome</div>
      <div style={{ position: "absolute", left: 1324, top: 490, height: 4, width: 540 * eout(ilerle(t, K(2, "also"), 0.6)),
        background: kagit(1), borderTop: `4px solid ${RENK.altin}` }} />
      <Liste t={t} x={1324} y={545} genislik={560} boyut={34} aralik={130} isaret="nokta" ogeler={[
        { bas: K(2, "major heart"), metin: "Major heart and circulation events" },
        { bas: K(2, "deaths"), metin: "Deaths" },
      ]} />
    </>
  );
};

export default S13;
