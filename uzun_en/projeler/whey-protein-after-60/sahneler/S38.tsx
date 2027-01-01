// Sahne 38 — kalite: FDA ön onayı yok; Consumer Reports kurşun testi.
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t23 = K(2, "23");
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])} />
      <BaslikBlok t={t} bas={K(0, "quality")} satirlar={["QUALITY"]} x={700} y={170} boyut={100} hiza="orta" bitis={K(2, "in 2025") - 0.2} />
      <Not t={t} bas={K(1, "doesn't approve")} metin="The FDA doesn't approve supplements before sale" x={1550} y={420}
        hiza="orta" genislik={520} boyut={40} agirlik={800} bitis={K(2, "in 2025") - 0.2} />
      <BaslikBlok t={t} bas={K(2, "in 2025")} satirlar={b.satirlar} x={1550} y={170} boyut={92} hiza="orta" />
      <Not t={t} bas={K(2, "Consumer Reports")} metin="Consumer Reports, 2025" x={1550} y={245} hiza="orta" genislik={560} boyut={32} />
      {/* 23 ürün; 16'sı vurgulanır */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 23 }, (_, i) => {
          const [sc] = pop(t, t23 + i * 0.03, 0.35);
          const yuksek = i < 16 && t >= K(2, "16") + i * 0.03;
          if (t < t23 + i * 0.03) return null;
          const x = 1550 - 5 * 38 + (i % 6) * 76, y = 330 + Math.floor(i / 6) * 70;
          return <circle key={i} cx={x} cy={y} r={26 * sc} fill={yuksek ? RENK.mercan : RENK.kagitAcik} stroke={RENK.murekkep} strokeWidth={3} />;
        })}
      </svg>
      <VurguRozet t={t} bas={K(2, "16")} vurgu={b.vurgu!} not={b.not} x={1550} y={610} genislik={500} renk={RENK.mercan} />
      <Not t={t} bas={K(2, "per serving")} metin="Lead per serving vs. a cautious limit" x={1550} y={860} hiza="orta" genislik={640} boyut={28} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(2, "in 2025")} />
    </>
  );
};

export default S38;
