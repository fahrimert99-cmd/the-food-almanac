// Sahne 8 — lif: suda şişen jel; mide ve ilaçlar için sonra önemli.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// statik Hap'ı kelime anında getirir
const ZamanliHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 45, 1780])}>
        {/* sıçrantının kenarındaki küçük karalama örtülür */}
        <div style={{ position: "absolute", left: 915, top: 930, width: 130, height: 50,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #E8DCC8 0%, #E8DCC8 62%, rgba(232,220,200,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "gummy")} capa={[890, 750]} konum={[440, 600]} metin="GUMMY FIBER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "gel")} capa={[690, 880]} konum={[360, 840]} metin="THAT GEL" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "fiber")} metin="FIBER" x={370} y={270} boyut={170} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "swells")} metin="swells in water" x={370} y={380} boyut={44} hiza="orta" genislik={560} />
      <Baslik t={t} bas={K(1, "later")} metin="LATER ON" x={1560} y={300} boyut={82} hiza="orta" renk={RENK.lacivert} />
      <ZamanliHap t={t} bas={K(1, "stomach")} x={1560} y={440} metin="YOUR STOMACH" renk={RENK.altin} />
      <ZamanliHap t={t} bas={K(1, "medicines")} x={1560} y={550} metin="YOUR MEDICINES" renk={RENK.mercan} />
    </>
  );
};

export default S08;
