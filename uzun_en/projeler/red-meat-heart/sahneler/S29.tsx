// Sahne 29 — yağsız beyaz et ve kırmızı et LDL'yi benzer yükseltti
import React from "react";
import { AdimAkisi, ANTON, Baslik, BaslikBlok, Etiket, INTER, Kamera, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tBas = K(1, "about as much"), tSon = s.cumleler[2].bas - 0.1;
  const aG = eout(ilerle(t, K(1, "raised"), 0.5)) * sol(t, tSon);
  const h = 250 * eout(ilerle(t, K(1, "raised"), 1.4));
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1800])}>
        {/* görseldeki dikey ton dikişi (x=964): sol tarafı yumuşakça aç */}
        <div style={{ position: "absolute", left: 500, top: 0, width: 464, height: 1080,
          background: "linear-gradient(90deg, rgba(255,255,254,0) 0%, rgba(255,255,254,0.4) 75%, rgba(255,255,254,0.4) 100%)" }} />
        <Etiket t={t} bas={K(1, "white meat")} capa={[690, 560]} konum={[830, 270]} metin="LEAN WHITE MEAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "lean red")} capa={[400, 500]} konum={[330, 210]} metin="LEAN RED MEAT" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={880} />
      <Baslik t={t} bas={K(0, "surprise")} bitis={tBas - 0.15} metin="THE SURPRISE" x={1860} y={220} boyut={100} hiza="sag" renk={RENK.koyuYesil} />
      <BaslikBlok t={t} bas={tBas} satirlar={b.satirlar} x={1860} y={200} boyut={94} hiza="sag" />
      {aG > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aG }}>
          {([[1340, "WHITE MEAT", RENK.altin], [1640, "RED MEAT", RENK.mercan]] as const).map(([x, ad, r]) => (
            <g key={ad}>
              <rect x={x - 80} y={760 - h} width={160} height={h} rx={10} fill={r} />
              <text x={x} y={740 - h} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 48, fill: r }}>LDL ↑</text>
              <text x={x} y={805} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, fill: RENK.lacivert }}>{ad}</text>
            </g>
          ))}
          <line x1={1220} x2={1760} y1={760} y2={760} stroke={RENK.murekkep} strokeWidth={4} />
          <text x={1490} y={865} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 24, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </svg>
      )}
      <AdimAkisi t={t} x={1490} y={500} boyut={34} numarali={false} adimlar={[
        { bas: K(2, "lean beef"), metin: "LEAN BEEF", renk: RENK.mercan }, { bas: K(2, "chicken"), metin: "CHICKEN", renk: RENK.altin }]} />
      <VurguRozet t={t} bas={K(2, "no meaningful")} vurgu="≈ SAME" not="no meaningful difference" x={1490} y={600} genislik={480} boyut={100} />
    </>
  );
};
export default S29;
