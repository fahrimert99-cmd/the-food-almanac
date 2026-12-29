import React from "react";
import { AbsoluteFill, ANTON, Baslik, Etiket, INTER, Ikon, IkonYol, Kamera, KaynakEtiketi, Liste, Not, Ortu, Panel, RENK, SP, VurguRozet, BolumKarti, eout, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Sahne 9: peynir solda, sağda on dilimli pay halkası (≈ 4/10).
const yay = (cx: number, cy: number, r: number, i: number) => {
  const a0 = (i / 10) * 2 * Math.PI - Math.PI / 2 + 0.025, a1 = ((i + 1) / 10) * 2 * Math.PI - Math.PI / 2 - 0.025;
  return `M ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`;
};

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const z = einout(ilerle(t, 0, s.sure + 0.7));
  const tOns = K(0, "single ounce"), tDort = K(0, "four tenths"), tLimit = K(0, "daily allowance"), tCau = K(1, "caution");
  const [sm, am] = pop(t, tOns, 0.5);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={[395 + 15 * z, 20 + 20 * z, 1920 - 60 * z]} sinirla={false}>
        {/* bıçak ağzındaki sahte yazı yaması */}
        <div style={{ position: "absolute", left: 1408, top: 632, width: 76, height: 58, borderRadius: "50%", transform: "rotate(-36deg)",
          background: "repeating-linear-gradient(0deg, rgba(120,126,130,0.22) 0 2px, rgba(0,0,0,0) 2px 9px), radial-gradient(closest-side, #CDD1D1 0%, #CDD1D1 72%, rgba(205,209,209,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "cheddar")} capa={[760, 420]} konum={[620, 130]} metin="CHEDDAR" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={780} />
      <Baslik t={t} bas={tOns} metin="1 OUNCE" x={1500} y={190} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 10 }, (_, i) => {
          const p = i < 4 ? eout(ilerle(t, tDort + i * 0.16, 0.35)) : 0;
          return (
            <g key={i} opacity={am}>
              <path d={yay(1500, 500, 170, i)} fill="none" stroke="#DCD5C4" strokeWidth={74} />
              {p > 0 && <path d={yay(1500, 500, 170, i)} fill="none" stroke={RENK.mercan} strokeWidth={74} opacity={p} />}
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 1500, top: 500, transform: `translate(-50%, -50%) scale(${sm})`, opacity: eout(ilerle(t, tDort, 0.4)),
        fontFamily: ANTON, fontSize: 92, color: RENK.mercan, whiteSpace: "nowrap" }}>≈ 4/10</div>
      <Not t={t} bas={tLimit} metin="of the 13 g daily limit" x={1500} y={720} hiza="orta" boyut={34} genislik={600} />
      <Not t={t} bas={K(0, "stricter")} metin="SATURATED FAT · AHA, to lower LDL" x={1500} y={772} hiza="orta" boyut={24} genislik={640} renk={RENK.gri} agirlik={800} />
      <Baslik t={t} bas={tCau} metin="CAUTION MAKES SENSE" x={1500} y={880} boyut={62} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S09;
