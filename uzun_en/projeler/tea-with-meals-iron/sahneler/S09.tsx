// Sahne 9 — polifenoller: bağırsakta hem olmayan demiri tutar (temsili şema).
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, random } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const bit = s.cumleler[1].bas - 0.2;
  const pS = eout(ilerle(t, K(1, "In the gut"), 0.6));
  const tLatch = K(1, "latch onto"), tHold = K(1, "hold"), tAz = K(1, "less of it");
  const DUVAR = 1640;
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 24, 1830])}>
        <Etiket t={t} bas={K(0, "Tea")} bitis={bit} capa={[760, 800]} konum={[1150, 760]} metin="TEA" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "coffee")} bitis={bit} capa={[760, 865]} konum={[1150, 890]} metin="COFFEE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "tannins")} bitis={bit} capa={[690, 240]} konum={[960, 320]} metin="TANNINS" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "polyphenols")} satirlar={b.satirlar} x={1440} y={220} boyut={116} hiza="orta" />
      <Not t={t} bas={tLatch} metin={b.not!} x={1440} y={305} hiza="orta" genislik={700} boyut={36} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: pS }}>
        {/* bağırsak duvarı */}
        <rect x={DUVAR} y={420} width={90} height={470} rx={30} fill="#E7B7A4" />
        {Array.from({ length: 11 }, (_, i) => (
          <rect key={i} x={DUVAR - 34} y={436 + i * 41} width={54} height={28} rx={14} fill="#E7B7A4" />
        ))}
        {/* demir tanecikleri: ilk altısı polifenole yakalanır, ikisi duvardan geçer */}
        {Array.from({ length: 8 }, (_, i) => {
          const gecer = i === 2 || i === 5;
          const y0 = 465 + i * 54;
          const x0 = 1130 + random(`fe${i}`) * 110;
          const git = einout(ilerle(t, K(1, "In the gut") + 0.2 + i * 0.08, 3.6));
          const tut = eout(ilerle(t, (gecer ? 1e9 : tLatch + i * 0.14), 0.5));
          const x = gecer
            ? x0 + (DUVAR + 150 - x0) * einout(ilerle(t, tAz + (i === 5 ? 0.5 : 0), 1.6))
            : x0 + (1430 + random(`x${i}`) * 80 - x0) * Math.min(git, einout(ilerle(t, K(1, "In the gut"), tHold - K(1, "In the gut") + 0.8)));
          return (
            <g key={i}>
              <circle cx={x} cy={y0} r={17} fill="#A4532F" stroke="#5E2D18" strokeWidth={3} />
              {!gecer && (
                <g opacity={tut} transform={`translate(${x} ${y0}) scale(${1.6 - 0.6 * tut})`}>
                  <circle r={25} fill="none" stroke={RENK.koyuYesil} strokeWidth={6} />
                  {[0, 1, 2].map((k) => (
                    <circle key={k} cx={25 * Math.cos(k * 2.1 - 1)} cy={25 * Math.sin(k * 2.1 - 1)} r={8} fill={RENK.koyuYesil} />
                  ))}
                </g>
              )}
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 1090, top: 912, width: 700, opacity: pS, display: "flex", justifyContent: "space-between",
        fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: RENK.lacivert }}>
        <span>NON-HEME IRON</span><span>GUT WALL</span>
      </div>
      <div style={{ position: "absolute", left: 1090, top: 372, opacity: pS, fontFamily: INTER, fontWeight: 800, fontSize: 20, letterSpacing: 3,
        color: RENK.gri, border: `2px solid ${RENK.gri}`, borderRadius: 8, padding: "2px 10px" }}>ILLUSTRATIVE</div>
    </>
  );
};

export default S09;
