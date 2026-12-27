// Sahne 6 — terazide yarım avokado; sağda ağırlık ve kalori.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cip = (bas: number, metin: string, x: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 470, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        background: RENK.kagitAcik, border: `4px solid ${RENK.lacivert}`, borderRadius: 24, padding: "10px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 40, color: RENK.lacivert, whiteSpace: "nowrap" }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1790])}>
        <Etiket t={t} bas={K(0, "California avocado")} capa={[370, 290]} konum={[800, 180]} metin="CALIFORNIA AVOCADO" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "Department")} metin="USDA FoodData Central" />
      <BaslikBlok t={t} bas={K(0, "flesh")} satirlar={["ONE WHOLE", "FRUIT"]} x={1480} y={240} boyut={112} hiza="orta" />
      {cip(K(0, "136"), "about 136 g", 1310)}
      {cip(K(0, "under 5"), "under 5 oz", 1660)}
      <VurguRozet t={t} bas={K(0, "230")} vurgu="≈ 230" not="calories in the flesh" x={1480} y={610} genislik={520} boyut={150} />
    </>
  );
};

export default S06;
