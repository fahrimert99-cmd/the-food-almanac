// Sahne 1: gece komodini, sağdaki boş kâğıtta başlık ve –17 MIN
import React from "react";
import { BaslikBlok, Baslik, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  const tDene = K(0, "two small trials");
  const tUyku = K(0, "fell asleep");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 24, 1820])}>
        {/* bozuk kadran rakamlarını temiz bir kadranla örter */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={700} cy={616} rx={94} ry={101} fill="#F4EFDD" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <line key={i} x1={700 + Math.sin(a) * 72} y1={616 - Math.cos(a) * 78} x2={700 + Math.sin(a) * 85} y2={616 - Math.cos(a) * 92}
              stroke="#2A2622" strokeWidth={i % 3 ? 3 : 6} strokeLinecap="round" />;
          })}
          <line x1={700} y1={616} x2={668} y2={556} stroke="#2A2622" strokeWidth={8} strokeLinecap="round" />
          <line x1={700} y1={616} x2={762} y2={575} stroke="#2A2622" strokeWidth={5} strokeLinecap="round" />
          <circle cx={700} cy={616} r={9} fill="#2A2622" />
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "lie awake")} bitis={tDene - 0.2} metin="AWAKE AFTER 60?" x={1440} y={430} boyut={92} hiza="orta" renk={RENK.lacivert} />
      {["SMALL TRIAL 1", "SMALL TRIAL 2"].map((ad, i) => {
        const [sc, al] = pop(t, tDene + i * 0.25, 0.5);
        return (
          <div key={ad} style={{ position: "absolute", left: 1270 + i * 340, top: 190, opacity: al, transform: `translate(-50%, 0) scale(${sc})` }}>
            <div style={{ whiteSpace: "nowrap", border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 26px", background: "#FCF8EC",
              fontFamily: "Inter", fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{ad}</div>
          </div>
        );
      })}
      <Not t={t} bas={K(0, "taking magnesium")} bitis={tUyku - 0.1} metin="people taking magnesium" x={1440} y={420} boyut={44} hiza="orta" genislik={700} agirlik={800} />
      <BaslikBlok t={t} bas={tUyku} satirlar={b.satirlar} x={1440} y={350} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "17 minutes")} vurgu={b.vurgu!} not={b.not} x={1440} y={565} genislik={560} boyut={140} />
      <Not t={t} bas={K(0, "than on placebo")} metin="faster than on placebo" x={1440} y={830} boyut={38} hiza="orta" genislik={700} agirlik={800} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S01;
