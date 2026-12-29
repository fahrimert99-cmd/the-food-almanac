// Sahne 41 — günlük protein: tabak solda, başlık ve rozet sağda.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  const [sh, ah] = pop(t, K(1, "over 65"), 0.5);
  const [sg, ag] = pop(t, K(1, "each day"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "protein")} capa={[400, 330]} konum={[200, 170]} metin="PROTEIN" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "protein")} satirlar={b.satirlar} x={1500} y={240} boyut={104} hiza="orta" renkler={[RENK.koyuYesil]} />
      {m.etiket && <KaynakEtiketi t={t} bas={K(1, "international expert group")} metin={m.etiket} />}
      <div style={{ position: "absolute", left: 1500, top: 380, transform: `translate(-50%, 0) scale(${sh})`, opacity: ah, whiteSpace: "nowrap" }}>
        <Hap metin="PEOPLE OVER 65" renk={RENK.lacivert} />
      </div>
      <VurguRozet t={t} bas={K(1, "1 to")} vurgu={b.vurgu!} not="per kg of body weight, at least" x={1500} y={480} genislik={480} boyut={130} />
      <div style={{ position: "absolute", left: 1500, top: 750, transform: `translate(-50%, 0) scale(${sg})`, opacity: ag, whiteSpace: "nowrap" }}>
        <Hap metin="EACH DAY" renk={RENK.yesil} />
      </div>
    </>
  );
};

export default S41;
