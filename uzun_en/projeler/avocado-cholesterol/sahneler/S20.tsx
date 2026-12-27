// Sahne 20 — küçük yazılar: yan sonuç, sponsor, bağımsız araştırmacılar (büyüteç kitabın üstünde gezer).
import React from "react";
import { BaslikBlok, INTER, Ikon, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const g = einout(ilerle(t, K(0, "caution"), 3.5));
  const am = eout(ilerle(t, K(0, "side result") - 0.1, 0.5));
  const mx = 360 + 470 * g, my = 560 + 60 * Math.sin(g * Math.PI);
  const kartlar = [
    { bas: K(0, "side result"), ust: "SIDE RESULT", alt: "not the main goal", ikon: "uyari" as const, renk: RENK.altin },
    { bas: K(1, "Hass"), ust: "TRIAL SPONSOR", alt: "Hass Avocado Board", ikon: "soru" as const, renk: RENK.mercan },
    { bas: K(1, "independent"), ust: "WHO RAN IT", alt: "independent researchers", ikon: "onay" as const, renk: RENK.yesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 40, 1880], [30, 60, 1780])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={am}>
          <line x1={mx + 66} y1={my + 66} x2={mx + 150} y2={my + 150} stroke={RENK.lacivert} strokeWidth={24} strokeLinecap="round" />
          <circle cx={mx} cy={my} r={92} fill="#fff" fillOpacity={0.18} stroke={RENK.lacivert} strokeWidth={14} />
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={0.2} satirlar={b.satirlar} x={1470} y={170} boyut={108} hiza="orta" />
      {kartlar.map((k, i) => {
        const [sc, al] = pop(t, k.bas, 0.55);
        const y = 420 + i * 170;
        return (
          <React.Fragment key={k.ust}>
            <div style={{ position: "absolute", left: 1150, top: y, width: 680, height: 138, boxSizing: "border-box", opacity: al,
              transform: `scale(${sc})`, paddingLeft: 136, display: "flex", flexDirection: "column", justifyContent: "center",
              background: "#FCF8EC", border: `3px solid ${k.renk}`, borderRadius: 24, boxShadow: "0 8px 22px rgba(48,40,34,0.14)",
              fontFamily: INTER, color: RENK.lacivert }}>
              <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: 4, color: k.renk }}>{k.ust}</div>
              <div style={{ fontWeight: 800, fontSize: 36 }}>{k.alt}</div>
            </div>
            <Ikon t={t} bas={k.bas + 0.1} ad={k.ikon} x={1222} y={y + 69} boyut={88} zemin={k.renk} />
          </React.Fragment>
        );
      })}
    </>
  );
};

export default S20;
