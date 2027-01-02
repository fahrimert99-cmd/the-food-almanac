// Sahne 49 — biftek ve pirzola için 145 F + 3 dakika dinlenme.
import React from "react";
import { BaslikBlok, Hap, Ikon, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Dijital ekrandaki anlamsız harfler boş ekranla örtülür.
const Ekran = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <rect x={827} y={131} width={45} height={35} rx={5} fill="#B9C7A8" stroke="#55604C" strokeWidth={2}
      transform="rotate(-57 849 149)" />
  </svg>
);

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}><Ekran /></Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "USDA targets")} metin="USDA TARGETS" x={1420} y={140} hiza="orta" genislik={700} boyut={34} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "Steaks")} satirlar={["STEAKS AND CHOPS"]} x={1420} y={248} boyut={88} hiza="orta" />
      {[["beef", "BEEF", 1240], ["pork", "PORK", 1420], ["lamb", "LAMB", 1600]].map(([ifade, metin, x]) => {
        const [sc, al] = pop(t, K(1, ifade as string), 0.5);
        return (
          <div key={metin} style={{ position: "absolute", left: x as number, top: 326, opacity: al,
            transform: `translate(-50%,0) scale(${sc})` }}><Hap metin={metin as string} renk={RENK.altin} boyut={28} /></div>
        );
      })}
      <VurguRozet t={t} bas={K(1, "145")} vurgu="145°F" not="includes roasts" x={1420} y={430} genislik={520} boyut={170} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(1, "rest")} ad="saat" x={1300} y={790} boyut={104} zemin={RENK.altin} />
      <Not t={t} bas={K(1, "rest")} metin="then rest at least" x={1375} y={740} boyut={36} />
      <Not t={t} bas={K(1, "three minutes")} metin="3 MINUTES" x={1375} y={786} boyut={58} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S49;
