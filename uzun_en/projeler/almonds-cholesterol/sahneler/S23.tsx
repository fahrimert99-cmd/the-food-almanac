// Sahne 23 — doz grafiği (meta.grafik): her çubuk sayısı söylendiğinde yükselir; muffin için değişim yok.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const GX = 260, GY = 480, GW = 1400, GH = 320;

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const tTam = K(0, "9.4"), tYarim = K(1, "4.4"), tMuf = K(2, "Muffins"), tYok = K(2, "no clear change");
  const yarim = g.cubuklar[0], tam = g.cubuklar[1];
  // soldan sağa: muffin (sıfır), yarım, tam porsiyon
  const cubuklar = [
    { etiket: "Muffins alone", deger: 0, metin: "", bas: tMuf },
    ...(yarim ? [{ ...yarim, renk: RENK.yesil, bas: tYarim - 0.05 }] : []),
    ...(tam ? [{ ...tam, renk: RENK.koyuYesil, bas: tTam - 0.05 }] : []),
  ];
  const aBas = eout(ilerle(t, 0.2, 0.6));
  const aKay = eout(ilerle(t, 1.0, 0.6));
  const [sA, aA] = pop(t, K(0, "two and a half"), 0.5);
  const [sY, aY] = pop(t, tYok, 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * aBas, background: RENK.altin }} />
      <Baslik t={t} bas={0.25} metin={g.baslik.toUpperCase()} x={156} y={205} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 270, opacity: aBas, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 160, top: 334, transform: `scale(${sA})`, transformOrigin: "0% 50%", opacity: aA,
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "8px 26px",
        fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, color: RENK.lacivert }}>
        FULL PORTION ≈ 2.5 OZ OF ALMONDS A DAY
      </div>
      <CubukGrafik t={t} bas={0.9} cubuklar={cubuklar} x={GX} y={GY} w={GW} h={GH} maks={10.5} />
      <div style={{ position: "absolute", left: GX + GW / 6, top: GY + GH - 78, transform: `translate(-50%, 0) scale(${sY})`, opacity: aY,
        whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.gri }}>NO CLEAR CHANGE</div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, opacity: aKay, textAlign: "center",
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S23;
