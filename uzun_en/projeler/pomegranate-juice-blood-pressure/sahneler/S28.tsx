// Sahne 28 — 2017 analizi aynı fikirde değil: süre belirsiz.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(2, "how long");
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1790])}>
        <Etiket t={t} bas={son} capa={[255, 650]} konum={[255, 870]} metin="2023: LOST" renk={RENK.mercan} />
        <Etiket t={t} bas={son + 0.4} capa={[805, 650]} konum={[805, 180]} metin="2017: STILL SEEN" renk={RENK.yesil} />
      </Kamera>
      {/* terazinin halkası sol üstte: kaynak etiketi sağa alındı */}
      {s.meta.etiket && (
        <div style={{ position: "absolute", left: 1180, top: 60, width: 720 }}><KaynakEtiketi t={t} metin={s.meta.etiket} /></div>
      )}
      <BaslikBlok t={t} bas={K(0, "disagreed")} satirlar={["2017:", "DISAGREED"]} x={1500} y={330} boyut={116} hiza="orta" bitis={K(1, "drop") - 0.3} />
      <VurguRozet t={t} bas={K(1, "4 points")} vurgu="≈ 4" not="point drop" x={1500} y={240} boyut={150} genislik={460} bitis={son - 0.1} />
      <Not t={t} bas={K(1, "12 weeks")} metin="trials longer than 12 weeks" x={1500} y={540} hiza="orta" boyut={38} agirlik={800} genislik={600} bitis={son - 0.1} />
      <BaslikBlok t={t} bas={son} satirlar={["HOW LONG?"]} x={1500} y={360} boyut={90} hiza="orta" />
      <BaslikBlok t={t} bas={K(2, "unsettled")} satirlar={s.meta.baslik!.satirlar} x={1500} y={510} boyut={140} hiza="orta" renkler={[RENK.mercan]} />
    </>
  );
};

export default S28;
