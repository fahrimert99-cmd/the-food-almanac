// Sahne 33 — günlük her soda için +%14 göreli kalça kırığı riski
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const [sc, al] = pop(t, K(1, "Diet soda"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1760])}>
        <Etiket t={t} bas={K(0, "soda")} capa={[800, 640]} konum={[800, 300]} metin="EACH DAILY SERVING" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Each")} satirlar={m.baslik!.satirlar} x={1470} y={220} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "14 percent")} vurgu={m.baslik!.vurgu!} not={m.baslik!.not} x={1470} y={430} genislik={540} boyut={150} renk={RENK.mercan} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1470, top: 750, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
          <Hap metin="DIET SODA: A LINK TOO" renk={RENK.mercan} boyut={34} />
        </div>
      )}
    </>
  );
};

export default S33;
