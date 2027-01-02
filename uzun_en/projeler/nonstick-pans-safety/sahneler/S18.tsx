// Sahne 18 — jöle deneyi: plastiksiz kaplardan tespit edilebilir mikroplastik yok.
import React from "react";
import { Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tLab = K(0, "Plymouth"), tPis = K(0, "cooked"), tJole = K(0, "jelly"), tKap = K(1, "without plastic");
  const tYok = K(1, "no detectable");
  const [sl, al] = pop(t, tLab, 0.55);
  const [sp, ap] = pop(t, tPis, 0.55);
  const cikis = sol(t, tKap - 0.1);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={tJole} capa={[640, 640]} konum={[330, 380]} metin="JELLY AS FOOD" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={tKap} capa={[1240, 520]} konum={[1500, 230]} metin="PLASTIC-FREE COOKWARE" renk={RENK.altin} boyut={30} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <div style={{ position: "absolute", left: 960, top: 150, transform: `translate(-50%, -50%) scale(${sl})`, opacity: al * cikis, whiteSpace: "nowrap" }}>
        <Hap metin="PLYMOUTH MARINE LABORATORY" renk={RENK.lacivert} boyut={34} />
      </div>
      <div style={{ position: "absolute", left: 960, top: 240, transform: `translate(-50%, -50%) scale(${sp})`, opacity: ap * cikis, whiteSpace: "nowrap" }}>
        <Hap metin="COOKED, THEN COOLED" renk={RENK.mercan} boyut={30} />
      </div>
      <VurguRozet t={t} bas={tYok} vurgu="NONE DETECTABLE" not="added microplastics" x={940} y={90} genislik={560} boyut={72} renk={RENK.koyuYesil} />
    </>
  );
};

export default S18;
