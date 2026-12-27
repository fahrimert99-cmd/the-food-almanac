// Sahne 34 — iki yılın sonunda yarıdan azı hâlâ içiyordu; soru çözülmedi.
import React from "react";
import { AbsoluteFill, BaslikBlok, Ikon, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const bit = K(1, "The researchers") - 0.1;
  return (
    <AbsoluteFill>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        {/* görseldeki dikey kâğıt tonu kenarı yumuşatılır */}
        <div style={{ position: "absolute", left: 1070, top: 0, width: 850, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 60px, ${kagit(1)} 100%)` }} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.3))} genislik={960} />
      <BaslikBlok t={t} bas={K(0, "less than half") - 0.3} bitis={bit} satirlar={b?.satirlar ?? []} x={1470} y={230} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "still drinking")} bitis={bit} vurgu={b?.vurgu ?? ""} not={b?.not} x={1470} y={440} boyut={150} genislik={440} />
      <Ikon t={t} bas={K(1, "extra analyses")} ad="soru" x={1470} y={220} boyut={110} zemin={RENK.altin} />
      <Not t={t} bas={K(1, "extra analyses")} metin="EXTRA ANALYSES" x={1470} y={300} hiza="orta" genislik={700} boyut={32} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "might help")} satirlar={["MIGHT HELP"]} x={1470} y={400} boyut={90} hiza="orta" />
      <Not t={t} bas={K(1, "main two year")} metin="MAIN TWO-YEAR RESULT" x={1470} y={540} hiza="orta" genislik={700} boyut={32} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "did not")} satirlar={["NOT SETTLED"]} x={1470} y={640} boyut={100} hiza="orta" renkler={[RENK.mercan]} />
    </AbsoluteFill>
  );
};

export default S34;
