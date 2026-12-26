// Sahne 26 — 1997 çalışması: aynı likopen dozu, taze domates ya da salça.
import React from "react";
import { Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kisi: React.FC<{ t: number; bas: number; x: number }> = ({ t, bas, x }) => {
  const [sc, al] = pop(t, bas, 0.4);
  return (
    <g transform={`translate(${x} 200) scale(${sc})`} opacity={al}>
      <circle cx={0} cy={-34} r={18} fill={RENK.lacivert} />
      <path d="M-28 34 v-14 a28 28 0 0 1 56 0 v14 z" fill={RENK.lacivert} />
    </g>
  );
};

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKisi = K(0, "five people");
  const [sd, ad] = pop(t, K(0, "same dose"), 0.5);
  const [so, ao] = pop(t, K(0, "corn oil"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        <Etiket t={t} bas={K(0, "fresh tomatoes")} capa={[450, 750]} konum={[560, 920]} metin="FRESH TOMATOES" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(0, "tomato paste")} capa={[1470, 540]} konum={[1470, 360]} metin="TOMATO PASTE" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {[0, 1, 2, 3, 4].map((i) => <Kisi key={i} t={t} bas={tKisi + i * 0.1} x={1340 + i * 80} />)}
      </svg>
      <div style={{ position: "absolute", left: 960, top: 140, transform: `translateX(-50%) scale(${sd})`, opacity: ad }}>
        <Hap metin="SAME LYCOPENE DOSE" renk={RENK.altin} boyut={30} />
      </div>
      <div style={{ position: "absolute", left: 1050, top: 880, transform: `translateX(-50%) scale(${so})`, opacity: ao }}>
        <Hap metin="BOTH WITH CORN OIL" renk={RENK.altin} boyut={30} />
      </div>
      <VurguRozet t={t} bas={K(1, "about a tenth")} vurgu="≈ 1/10" not="the weight of the fresh tomatoes" x={1470} y={790} genislik={300} boyut={84} />
    </>
  );
};

export default S26;
