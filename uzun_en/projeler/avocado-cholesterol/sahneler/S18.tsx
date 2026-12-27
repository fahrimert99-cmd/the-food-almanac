// Sahne 18 — LDL ve toplam kolesterolde küçük düşüş.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sv, av] = pop(t, K(1, "compared with"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [20, 30, 1860], [0, 60, 1760])}>
        <Etiket t={t} bas={K(1, "avocado group")} capa={[800, 870]} konum={[1170, 830]} metin="AVOCADO GROUP" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Cholesterol")} satirlar={b.satirlar} x={1450} y={185} boyut={118} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "2.5")} vurgu={b.vurgu!} not="LDL, mg/dL lower" x={1250} y={430} genislik={400} boyut={130} />
      <VurguRozet t={t} bas={K(1, "about 3")} vurgu="–3" not="total cholesterol, about" x={1690} y={430} genislik={400} boyut={130} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1470, top: 740, transform: `translate(-50%, -50%) scale(${sv})`, opacity: av }}>
        <Hap metin="VS. USUAL DIET GROUP" renk={RENK.lacivert} />
      </div>
    </>
  );
};

export default S18;
