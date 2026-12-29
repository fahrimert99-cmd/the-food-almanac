// Sahne 43 — ağrı kesiciler: düzenli NSAID kullanımı önerilmez.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "against regular"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        <Etiket t={t} bas={K(1, "ibuprofen")} capa={[440, 500]} konum={[330, 180]} metin="IBUPROFEN" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(1, "naproxen")} capa={[750, 500]} konum={[880, 180]} metin="NAPROXEN" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "medicine")} satirlar={s.meta.baslik!.satirlar} x={1540} y={200} boyut={104} hiza="orta" />
      <Not t={t} bas={K(1, "After")} metin="after diverticulitis" x={1540} y={385} hiza="orta" genislik={600} />
      <div style={{ position: "absolute", left: 1540, top: 490, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 2, whiteSpace: "nowrap" }}>AVOID REGULAR USE</div>
      <Not t={t} bas={K(1, "NSAIDs")} metin="anti-inflammatory painkillers (NSAIDs)" x={1540} y={545} hiza="orta" genislik={640} boyut={30} />
      <VurguRozet t={t} bas={K(1, "twice")} vurgu="2+ A WEEK" not="counts as regular use" x={1540} y={650} genislik={480} boyut={96} />
    </>
  );
};

export default S43;
