// Sahne 47: beşinci adım, kemik yoğunluğu testi. Cihaz etiketlenir; tarama ışığı masanın üstünde gezer, altta tarama önerisi.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTest = K(1, "bone density test"), tKur = K(2, "US Preventive"), tSc = K(2, "screening"), t65 = K(2, "65 and older");
  const tGenc = K(2, "younger women"), tMen = K(3, "Men"), tRisk = K(3, "own risk");
  const aIs = eout(ilerle(t, tTest, 0.5)) * sol(t, tKur);
  const x = 780 + 370 * (0.5 - 0.5 * Math.cos((t - tTest) * 2.2));
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1780])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points={`${x - 8},285 ${x + 8},285 ${x + 34},592 ${x - 34},592`} fill={RENK.altin} opacity={0.32 * aIs} />
        </svg>
        <Etiket t={t} bas={tTest} bitis={tKur} capa={[1000, 270]} konum={[1330, 330]} metin="DENSITY SCANNER" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={tTest} bitis={tKur - 0.1} metin="BONE DENSITY TEST" x={960} y={135} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
      <KaynakEtiketi t={t} bas={tKur} metin="US Preventive Services Task Force · 2025" y={130} />
      <VurguRozet t={t} bas={tSc} bitis={tMen - 0.2} vurgu="65+" not="screen women 65 and older" x={960} y={730} renk={RENK.koyuYesil} genislik={460} boyut={130} />
      <VurguRozet t={t} bas={tGenc} bitis={tMen - 0.2} vurgu="UNDER 65" not="some women at higher risk" x={1500} y={750} genislik={460} boyut={90} />
      <VurguRozet t={t} bas={tMen} vurgu="MEN" not="discuss your own risk" x={960} y={730} genislik={520} boyut={120} />
    </AbsoluteFill>
  );
};

export default S47;
