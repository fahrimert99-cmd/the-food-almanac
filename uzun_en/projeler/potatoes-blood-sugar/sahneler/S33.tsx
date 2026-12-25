// Sahne 33 — sıcaklık: soğuyan patateste nişastanın bir kısmı dirençli nişastaya döner.
import React from "react";
import { BaslikBlok, Baslik, Etiket, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSic = K(0, "temperature"), tSoğu = K(1, "cools"), tNis = K(1, "starch changes"), tDir = K(1, "resistant");
  const tBag = K(1, "small intestine"), tAz = K(1, "less easily");
  const pZ = eout(ilerle(t, tNis, 0.5));
  const don = eout(ilerle(t, K(1, "changes"), 1.6));
  const [sc, al] = pop(t, tBag, 0.55);
  const aAz = eout(ilerle(t, tAz, 0.5));
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])}>
        <Etiket t={t} bas={tSoğu} metin="COOLING POTATOES" capa={[560, 420]} renk={RENK.koyuYesil} konum={[760, 190]} />
      </Kamera>
      <Baslik t={t} bas={tSic} bitis={tDir - 0.3} metin="TEMPERATURE" renk={RENK.lacivert} x={1540} y={330} boyut={104} hiza="orta" />
      {/* temsili nişasta zinciri: boncuklar mercandan altına döner */}
      {pZ > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: pZ }}>
          {Array.from({ length: 11 }, (_, i) => {
            const x = 1275 + i * 53, y = 520 + Math.sin(i * 1.15) * 30 * (1 - don * 0.5);
            const d = i % 2 === 0 && don > i / 12;
            return <circle key={i} cx={x} cy={y} r={26} fill={d ? RENK.altin : RENK.mercan} stroke={RENK.murekkep} strokeWidth={4} />;
          })}
          <text x={1540} y={605} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 24, letterSpacing: 3, fill: RENK.gri }}>STARCH · ILLUSTRATIVE</text>
        </svg>
      )}
      <BaslikBlok t={t} bas={tDir} satirlar={s.meta.baslik!.satirlar} x={1540} y={220} boyut={112} hiza="orta" />
      <Not t={t} bas={tDir + 0.5} metin={s.meta.baslik!.not!} x={1540} y={650} hiza="orta" genislik={640} boyut={32} />
      <div style={{ position: "absolute", left: 1540, top: 730, transform: `translate(-50%,0) scale(${sc})`, opacity: al, width: 560,
        padding: "16px 20px", textAlign: "center", background: "#FCF8EC", border: `4px solid ${RENK.koyuYesil}`, borderRadius: 26 }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: RENK.lacivert }}>SMALL INTESTINE</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.koyuYesil, opacity: aAz }}>digests it less easily</div>
      </div>
    </>
  );
};

export default S33;
