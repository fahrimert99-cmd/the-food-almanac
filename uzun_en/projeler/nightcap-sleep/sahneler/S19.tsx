// Sahne 19 — geri tepme: karaciğer alkolü temizler, sarkaç öteki yana savrulur.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSar = K(1, "sedating effect"), tSav = K(1, "swing");
  // sarkaç: sakin yanda durur, "swing" ile öteki yana geçer ve sönerek salınır
  const gec = einout(ilerle(t, tSav, 1.3));
  const dt = Math.max(0, t - tSav - 1.3);
  const aci = -30 + 60 * gec + (dt > 0 ? 6 * Math.sin(dt * 2.6) * Math.exp(-dt * 0.25) : 0);
  const aS = eout(ilerle(t, tSar - 0.4, 0.6));
  const aHafif = eout(ilerle(t, K(1, "lighter"), 0.5));
  const [sc, al] = pop(t, K(2, "rebound"), 0.6);
  const yazi = { fontFamily: INTER, fontWeight: 800, fontSize: 28 } as const;
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1850])}>
        {/* görseldeki bozuk çubuk üçgeni kâğıt yamasıyla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="750,390 830,200 870,200 1010,640 990,750 560,750 565,600 640,420" fill="#F4F4EF" stroke="#F4F4EF" strokeWidth={26} strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={K(0, "liver")} capa={[300, 430]} konum={[330, 170]} metin="LIVER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "alcohol")} capa={[360, 780]} konum={[700, 830]} metin="ALCOHOL" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(2, "Researchers") - 0.2} satirlar={s.meta.baslik?.satirlar ?? ["THE REBOUND"]} x={1340} y={820} boyut={110} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aS }}>
        <path d="M 1063 520 A 450 450 0 0 0 1617 520" fill="none" stroke={RENK.gri} strokeWidth={3} strokeDasharray="10 12" opacity={0.6} />
        <g transform={`rotate(${aci} 1340 165)`}>
          <line x1={1340} y1={165} x2={1340} y2={600} stroke={RENK.murekkep} strokeWidth={8} />
          <circle cx={1340} cy={615} r={48} fill={RENK.altin} stroke={RENK.murekkep} strokeWidth={5} />
        </g>
        <circle cx={1340} cy={165} r={16} fill={RENK.murekkep} />
        <text x={1600} y={690} textAnchor="middle" style={{ ...yazi, fill: RENK.lacivert }}>SEDATION</text>
        <g opacity={aHafif}>
          <text x={1080} y={690} textAnchor="middle" style={{ ...yazi, fill: RENK.mercan }}>LIGHTER,</text>
          <text x={1080} y={726} textAnchor="middle" style={{ ...yazi, fill: RENK.mercan }}>BROKEN SLEEP</text>
        </g>
      </svg>
      <div style={{ position: "absolute", left: 1340, top: 894, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        ...yazi, fontSize: 26, letterSpacing: 3, color: RENK.gri, whiteSpace: "nowrap" }}>WHAT RESEARCHERS CALL IT</div>
    </>
  );
};

export default S19;
