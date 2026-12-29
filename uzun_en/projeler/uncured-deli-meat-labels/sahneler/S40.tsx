// Sahne 40 — ısıtma kuralı: tava solda, başlıklar sağda.
import React from "react";
import { BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tIsit = K(1, "Heat it");
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [40, 20, 1850], [90, 50, 1750])}>
        <Etiket t={t} bas={K(0, "deli meat")} bitis={K(1, "steaming hot")} capa={[420, 700]} konum={[250, 210]} metin="DELI MEAT" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={K(1, "steaming hot")} kaynak={[640, 640]} hedef={[640, 230]} adet={40} aralik={0.14} renk="#fff" boyut={7} />
        <Etiket t={t} bas={K(1, "165 degrees")} capa={[900, 835]} konum={[1310, 850]} metin="CHECK THE TEMPERATURE" renk={RENK.altin} />
      </Kamera>
      {m(s) && <KaynakEtiketi t={t} metin={m(s)!} />}
      <BaslikBlok t={t} bas={K(0, "65 and older")} bitis={tIsit - 0.3} satirlar={["65 AND OLDER:", "NOT COLD"]} x={1840} y={330} boyut={100} hiza="sag" />
      <BaslikBlok t={t} bas={tIsit} satirlar={["HEAT UNTIL", "STEAMING"]} x={1840} y={240} boyut={118} hiza="sag" />
      <VurguRozet t={t} bas={K(1, "165 degrees")} vurgu="165°F" not="ideally" x={1610} y={480} genislik={420} boyut={128} />
      <div style={{ position: "absolute", left: 1610, top: 760, transform: "translateX(-50%)" }}>
        <Hap metin="EAT IT SOON" renk={RENK.yesil} boyut={36} style={{ opacity: eout(ilerle(t, K(2, "eat it soon"), 0.5)) }} />
      </div>
    </>
  );
};
const m = (s: SP["s"]) => s.meta.etiket;

export default S40;
