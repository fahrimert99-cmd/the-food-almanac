// Sahne 7 — terazide bir kap lor; sağda ağırlık ve protein.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/07" sinirla={false} pencere={kameraYolu(t, s.sure, [-130, 0, 1920], [-90, 25, 1830])}>
        {/* terazi kadranındaki bozuk rakamlar örtülür, ibre yeniden çizilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={603} cy={757} rx={139} ry={130} fill="#F3F1E8" />
          {Array.from({ length: 24 }, (_, i) => {
            const a = (i * Math.PI) / 12;
            return <line key={i} x1={603 + 120 * Math.sin(a)} y1={757 - 112 * Math.cos(a)} x2={603 + 136 * Math.sin(a)} y2={757 - 127 * Math.cos(a)} stroke={RENK.murekkep} strokeWidth={3} />;
          })}
          <line x1={603} y1={762} x2={590} y2={645} stroke={RENK.murekkep} strokeWidth={8} strokeLinecap="round" />
          <circle cx={603} cy={762} r={17} fill={RENK.murekkep} />
        </svg>
        <Etiket t={t} bas={K(1, "cottage cheese")} capa={[640, 250]} konum={[930, 390]} metin="2% COTTAGE CHEESE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "One cup")} satirlar={b.satirlar} x={1500} y={260} boyut={150} hiza="orta" />
      <Not t={t} bas={K(1, "226")} metin="about 226 grams" x={1500} y={370} boyut={44} agirlik={800} hiza="orta" genislik={600} />
      <VurguRozet t={t} bas={K(1, "25 grams")} vurgu={b.vurgu!} not={b.not} x={1500} y={470} boyut={180} genislik={620} />
      <Not t={t} bas={K(1, "United")} metin="U.S. Department of Agriculture data" x={1500} y={800} boyut={30} hiza="orta" genislik={700} />
      <KaynakEtiketi t={t} bas={K(1, "United")} metin={s.meta.etiket!} />
    </>
  );
};

export default S07;
