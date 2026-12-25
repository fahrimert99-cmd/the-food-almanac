// Sahne 15 — günde yaklaşık 1/3 bardak: −%14; fazlası pek eklemedi (temsili eğri).
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Panel, RENK, SP, VurguRozet, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tFazla = K(1, "eating more");
  const aG = eout(ilerle(t, tFazla - 0.1, 0.4));
  const p = einout(ilerle(t, tFazla, K(1, "add much") - tFazla + 0.3));
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1840])}>
        <Etiket t={t} bas={K(0, "a third of a cup") - 0.05} capa={[520, 450]} konum={[330, 200]} metin="ABOUT ⅓ CUP A DAY" renk={RENK.altin} boyut={30} />
      </Kamera>
      <Panel a={1} genislik={1100} opak={1} />
      <KaynakEtiketi t={t} metin="Gijsbers et al. · Am J Clin Nutr · 2016" />
      <BaslikBlok t={t} bas={K(0, "yogurt") - 0.1} satirlar={b.satirlar} x={1515} y={175} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "14 percent") - 0.05} vurgu={b.vurgu!} not={b.not} x={1515} y={375} genislik={560} boyut={140} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aG} style={{ fontFamily: INTER, fontWeight: 800 }}>
          <polyline points="1250,650 1250,880 1810,880" fill="none" stroke={RENK.murekkep} strokeWidth={4} />
          <path d="M 1255 690 C 1310 790, 1370 815, 1450 820 L 1790 824" fill="none" stroke={RENK.koyuYesil} strokeWidth={10}
            strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
          <text x={1270} y={670} fontSize={24} fill={RENK.lacivert}>linked risk</text>
          <text x={1810} y={918} fontSize={24} fill={RENK.lacivert} textAnchor="end">more yogurt →</text>
          <text x={1810} y={670} fontSize={20} letterSpacing={3} fill={RENK.gri} textAnchor="end">ILLUSTRATIVE</text>
          <text x={1630} y={790} fontSize={28} fill={RENK.koyuYesil} textAnchor="middle" opacity={eout(ilerle(t, K(1, "add much"), 0.4))}>NOT MUCH MORE</text>
        </g>
      </svg>
    </>
  );
};

export default S15;
