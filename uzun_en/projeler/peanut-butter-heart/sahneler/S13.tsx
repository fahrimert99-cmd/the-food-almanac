// Sahne 13 — grafik: yer fıstığı ve fıstık ezmesi yan yana (meta.grafik), iki grup.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const [pAll, bAll, pKor, bKor] = g.cubuklar;
  const tYer = K(1, "peanuts were linked"), tEzme = K(2, "Peanut butter"), tSifir = K(2, "close to zero");
  const cubuklar = [
    { ...pAll, etiket: "all CVD", renk: RENK.koyuYesil, bas: tYer },
    { ...pKor, etiket: "coronary", renk: RENK.yesil, bas: tYer + 0.45 },
    { ...bAll, etiket: "all CVD", renk: RENK.altin, bas: tEzme },
    { ...bKor, etiket: "coronary", renk: RENK.altin, bas: tSifir },
  ];
  const a = eout(ilerle(t, 0.2, 0.6));
  const aAlt = eout(ilerle(t, K(0, "two foods"), 0.5));
  const aK = eout(ilerle(t, 1.0, 0.6));
  const grup = (bas: number, x: number, metin: string, renk: string) => (
    <div style={{ position: "absolute", left: x, width: 600, top: 370, textAlign: "center", opacity: eout(ilerle(t, bas, 0.5)),
      fontFamily: INTER, fontWeight: 800, fontSize: 38, letterSpacing: 4, color: renk, borderBottom: `5px solid ${renk}`,
      paddingBottom: 8 }}>{metin}</div>
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={205} boyut={72} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 266, opacity: aAlt, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      {grup(K(0, "two foods"), 280, "PEANUTS", RENK.koyuYesil)}
      {grup(K(0, "side by side"), 1040, "PEANUT BUTTER", RENK.altin)}
      <CubukGrafik t={t} bas={K(1, "highest")} cubuklar={cubuklar} x={200} y={560} w={1520} h={260} maks={16} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 905, textAlign: "center", opacity: aK, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S13;
