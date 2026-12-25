// Sahne 30 — etki mütevazı; çalışma 65 yaş üstünü kapsamıyor (ortalama ≈41, çoğu kadın).
import React from "react";
import { BaslikBlok, IkonYol, INTER, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol, staticFile } from "../kutuphane";

// Görselde büyütecin fazladan sağ sapı var: temiz ahşap bölgeler kopyalanarak örtülür (görsel koordinatı).
const YAMALAR = [
  { d: "M606 568 Q668 558 712 522 L790 585 L905 765 L800 830 L690 700 Z", dx: -165, dy: 300 },
  { d: "M790 740 L900 700 L1075 985 L1065 1068 L925 1072 L800 900 Z", dx: 760, dy: 480 },
];

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYas = K(1, "It also studied");
  const [sc, al] = pop(t, K(0, "only just"), 0.55);
  const a = al * sol(t, tYas - 0.2);
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <filter id="yumusak30"><feGaussianBlur stdDeviation="5" /></filter>
            {YAMALAR.map((y, i) => (
              <mask key={i} id={`yama30-${i}`} maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
                <path d={y.d} fill="#fff" stroke="#fff" strokeWidth={14} filter="url(#yumusak30)" />
              </mask>
            ))}
          </defs>
          {YAMALAR.map((y, i) => (
            <g key={i} mask={`url(#yama30-${i})`}>
              <image href={staticFile("img/tam/30.jpg")} x={y.dx} y={y.dy} width={1920} height={1080} preserveAspectRatio="none" />
            </g>
          ))}
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "effect modest")} satirlar={["A SMALL", "EFFECT"]} x={1500} y={230} boyut={130} hiza="orta" />
      <div style={{ position: "absolute", left: 1500, top: 560, transform: `translate(-50%,0) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 999,
        padding: "14px 32px", fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>
        <IkonYol ad="uyari" boyut={40} renk={RENK.altin} kalinlik={4} />
        ONLY JUST SIGNIFICANT
      </div>
      <Liste t={t} x={1220} y={530} aralik={100} boyut={40} isaret="nokta" genislik={660} ogeler={[
        { bas: K(1, "no older than 65"), metin: "No one older than 65" },
        { bas: K(1, "average age"), metin: "Average age about 41" },
        { bas: K(1, "mostly women"), metin: "Mostly women" },
      ]} />
      <Not t={t} bas={K(1, "women") + 0.1} metin="not a study of older seniors" x={1500} y={850} boyut={34} renk={RENK.mercan} hiza="orta" agirlik={800} genislik={640} />
    </>
  );
};

export default S30;
