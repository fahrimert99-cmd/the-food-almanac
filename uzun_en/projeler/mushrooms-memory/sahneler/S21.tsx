import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, Not, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani } from "../kutuphane";

// Gerçek veri grafiği (proje meta): haftalık mantar alışkanlığına göre bunama riski
const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const t19 = K(0, "19 percent"), tAz = K(0, "less than once"), tBir = K(1, "Once or twice");
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={120} y={170} boyut={78} renk={RENK.koyuYesil} />
      <Not t={t} bas={0.5} metin={g.alt} x={124} y={230} />
      <CubukGrafik t={t} bas={0.8} x={200} y={390} w={1200} h={450} maks={125} cubuklar={[
        { etiket: g.cubuklar[0].etiket, deger: 100, metin: "100", renk: RENK.gri, bas: tAz - 0.1 },
        { etiket: g.cubuklar[1].etiket, deger: 95, metin: "95", renk: RENK.altin, bas: tBir - 0.05 },
        { etiket: g.cubuklar[2].etiket, deger: 81, metin: "81", renk: RENK.koyuYesil, bas: K(0, "three or more") },
      ]} />
      <VurguRozet t={t} bas={t19} vurgu="–19%" not="lower dementia risk with 3+ a week" x={1620} y={520} renk={RENK.koyuYesil} genislik={390} />
      <Not t={t} bas={K(1, "no clear")} metin="NO CLEAR DIFFERENCE" x={800} y={320} hiza="orta" genislik={460} boyut={32}
        renk={RENK.mercan} agirlik={800} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", opacity: eout(ilerle(t, 1, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};
export default S21;
