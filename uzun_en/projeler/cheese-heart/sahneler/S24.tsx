// Sahne 24 — sonuç: LDL ≈115 (peynir) ve ≈133 (ayrı bileşenler).
import React from "react";
import { BaslikBlok, CubukGrafik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t115 = K(0, "115"), t133 = K(0, "133");
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "cheese")} capa={[665, 700]} konum={[300, 300]} metin="CHEESE" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "taken apart")} capa={[840, 750]} konum={[880, 920]} metin="BUTTER" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={["WHOLE CHEESE"]} x={1470} y={180} boyut={104} hiza="orta" />
      <CubukGrafik t={t} bas={K(0, "lower LDL")} x={1100} y={420} w={740} h={400} maks={140} birimEtiketi="" cubuklar={[
        { etiket: "Cheese", deger: 115, metin: "≈115", renk: RENK.koyuYesil, bas: t115 - 0.05 },
        { etiket: "Taken apart", deger: 133, metin: "≈133", renk: RENK.mercan, bas: t133 - 0.05 },
      ]} />
      <div style={{ opacity: t >= K(0, "lower LDL") ? 1 : 0 }}>
        <BaslikBlok t={t} bas={K(0, "lower LDL")} satirlar={["LDL, mg/dL"]} x={1470} y={275} boyut={44} hiza="orta" renkler={[RENK.altin]} />
      </div>
    </>
  );
};

export default S24;
