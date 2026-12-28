// Sahne 12 — toplam yağ %74 az; trigliserit daha az yükseldi.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAir = K(0, "air-fried"), tYuz = K(0, "74 percent"), tSonra = K(1, "Afterward"), tTg = K(1, "triglycerides"), tAz = K(1, "rose far less"), tDeep = K(1, "deep-fried");
  const pG = eout(ilerle(t, tTg, 0.6));
  const pA = eout(ilerle(t, tAz, 1.4)), pD = eout(ilerle(t, tDeep, 1.0));
  const yazi = { fontFamily: INTER, fontWeight: 800 } as const;
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1800])}>
        <Etiket t={t} bas={tAir} capa={[700, 150]} konum={[1010, 95]} metin="AIR-FRIED MEAL" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={tYuz} bitis={tSonra - 0.1} vurgu="–74%" not="TOTAL FAT" x={1420} y={300} genislik={520} boyut={180} />
      {s.meta.baslik && <BaslikBlok t={t} bas={tAz} satirlar={s.meta.baslik.satirlar} x={1420} y={200} boyut={100} hiza="orta" />}
      {/* şematik çizim: sayı yok */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={pG}>
          <polyline points="1040,430 1040,840 1800,840" fill="none" stroke={RENK.murekkep} strokeWidth={4} />
          <text x={1060} y={430} style={{ ...yazi, fontSize: 26, fill: RENK.lacivert }}>BLOOD TRIGLYCERIDES</text>
          <text x={1800} y={885} textAnchor="end" style={{ ...yazi, fontSize: 24, fill: RENK.lacivert }}>AFTER THE MEAL →</text>
          <text x={1040} y={885} style={{ fontFamily: INTER, fontWeight: 600, fontSize: 20, letterSpacing: 2, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </g>
        {pA > 0 && (
          <path d="M 1040 780 C 1220 770 1300 690 1450 690 S 1650 735 1790 750" fill="none" stroke={RENK.yesil} strokeWidth={11}
            strokeLinecap="round" pathLength={1} strokeDasharray={`${pA} 1`} />
        )}
        {pD > 0 && (
          <path d="M 1040 780 C 1220 760 1280 505 1450 505 S 1650 630 1790 670" fill="none" stroke={RENK.mercan} strokeWidth={11}
            strokeLinecap="round" pathLength={1} strokeDasharray={`${pD} 1`} />
        )}
        <text x={1550} y={505} opacity={pD} style={{ ...yazi, fontSize: 28, fill: RENK.mercan }}>DEEP-FRIED</text>
        <text x={1600} y={800} opacity={ilerle(t, tAz + 0.6, 0.4)} style={{ ...yazi, fontSize: 28, fill: RENK.koyuYesil }}>AIR-FRIED</text>
      </svg>
    </>
  );
};

export default S12;
