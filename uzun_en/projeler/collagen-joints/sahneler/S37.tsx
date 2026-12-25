// Harvard: kolajen araştırmalarının çoğu sektör bağlantılı.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "authors with"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [60, 30, 1820], [0, 0, 1920])}>
        {/* para üstü sahte işaretleri örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {[[1014, 590, 24], [981, 621, 27], [921, 647, 27], [1072, 637, 27]].map(([x, y, r]) => (
            <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.36} fill="#C9A866" />
          ))}
        </svg>
        <Etiket t={t} bas={K(1, "collagen research")} capa={[700, 520]} konum={[270, 530]} metin="COLLAGEN RESEARCH" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "related industries")} capa={[1070, 640]} konum={[1640, 660]} metin="INDUSTRY FUNDING" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 1660, top: 820, opacity: al, transform: `translate(-50%,-50%) scale(${sc})` }}>
        <Hap metin="AUTHORS WITH TIES" renk={RENK.mercan} />
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "just")} satirlar={["NOT JUST", "ONE STUDY"]} x={64} y={200} boyut={100} />
      <Not t={t} bas={K(1, "most")} metin="Most, or all: at least partly industry-linked" x={68} y={390} genislik={720} boyut={32} agirlik={800} />
    </>
  );
};

export default S37;
