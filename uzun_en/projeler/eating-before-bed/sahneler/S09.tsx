// Sahne 9 — dört saatlik toplam artış (+%18) ve sabaha kadar daha az yağ yakımı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1820])}>
        <Etiket t={t} bas={K(1, "morning")} capa={[850, 250]} konum={[1130, 150]} metin="BY MORNING" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "burned less")} capa={[600, 640]} konum={[1180, 800]} metin="LESS FAT BURNED" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "next four hours")} satirlar={["4 HOURS", "AFTER DINNER"]} x={1460} y={330} boyut={96} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "18 percent")} vurgu="+18%" not="larger glucose rise" x={1460} y={500} genislik={420} boyut={120} />
    </>
  );
};

export default S09;
