import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, pop } from "../kutuphane";

// Tabak solda; sağ panelde "salty six", porsiyon ve günlük sınırın üçte biri
const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSalty = K(0, "salty six"), tOz = K(1, "2 ounce"), tDilim = K(1, "about 6"), tUc = K(1, "a third");
  const [sc, al] = pop(t, tUc, 0.6);
  return (
    <>
      <Kamera gorsel="tam/32" sinirla={false} pencere={kameraYolu(t, s.sure, [300, 0, 1920], [330, 24, 1840])}>
        <Etiket t={t} bas={K(0, "cold cuts")} capa={[650, 420]} konum={[1010, 105]} metin="COLD CUTS" renk={RENK.mercan} />
      </Kamera>
      <Panel a={1} genislik={860} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={tSalty} satirlar={["THE SALTY", "SIX"]} x={1840} y={200} boyut={100} hiza="sag" />
      <VurguRozet t={t} bas={tOz} vurgu="2 OZ" not="one serving of deli meat" x={1590} y={400} genislik={440} boyut={92} renk={RENK.lacivert} />
      <Not t={t} bas={tDilim} metin="about 6 thin slices" x={1590} y={586} hiza="orta" boyut={34} agirlik={800} />
      {/* günlük sınırın üçte biri: halka */}
      <div style={{ position: "absolute", left: 1590, top: 790, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <svg width={260} height={260} viewBox="-130 -130 260 260">
          <circle r={104} fill="#FCF8EC" stroke={RENK.lacivert} strokeOpacity={0.14} strokeWidth={34} />
          <circle r={104} fill="none" stroke={RENK.mercan} strokeWidth={34} transform="rotate(-90)"
            strokeDasharray={`${(653.45 / 3) * eout(ilerle(t, tUc + 0.1, 0.9))} 700`} />
          <text y={24} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 68, fill: RENK.mercan }}>1/3</text>
        </svg>
      </div>
      <div style={{ position: "absolute", left: 1590, top: 920, transform: "translateX(-50%)", opacity: al, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>up to this much of a day's limit</div>
    </>
  );
};

export default S32;
