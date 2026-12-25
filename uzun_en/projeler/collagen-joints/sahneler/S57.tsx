// Sahne 57 — ani şiş, sıcak, kızarık ya da yük taşıyamayan diz: vakit kaybetmeden doktor.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Panel, RENK, SP, VurguRozet,  kameraYolu, kelimeZamani } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(1, "knee")} capa={[650, 610]} konum={[330, 330]} metin="KNEE" renk={RENK.mercan} boyut={32} />
        {/* görseldeki dikey ton dikişini yumuşatan bant */}
        <div style={{ position: "absolute", left: 930, top: 0, width: 130, height: 1080,
          background: "linear-gradient(to right, rgba(245,244,236,0), #F5F4EC 40%, #F5F4EC 60%, rgba(245,244,236,0))" }} />
      </Kamera>
      <Panel a={1} genislik={1130} opak={0.97} />
      <VurguRozet t={t} bas={0.05} bitis={K(1, "suddenly") - 0.3} vurgu="ONE MORE" x={1420} y={380} boyut={90} genislik={500} />
      <BaslikBlok t={t} bas={K(1, "medical") - 0.1} satirlar={s.meta.baslik?.satirlar ?? ["SEE A", "DOCTOR"]} x={1100} y={190} boyut={120} />
      <Liste t={t} x={1100} y={440} aralik={100} boyut={42} isaret="nokta" ogeler={[
        { bas: K(1, "suddenly"), metin: "Suddenly swollen", renk: RENK.mercan },
        { bas: K(1, "hot"), metin: "Hot or red", renk: RENK.mercan },
        { bas: K(1, "can't bear"), metin: "Can't bear your weight", renk: RENK.mercan },
      ]} />
      <VurguRozet t={t} bas={K(1, "not a supplement")} vurgu="PROMPTLY" not="not a supplement" x={1420} y={750} boyut={72} renk={RENK.koyuYesil} genislik={500} />
    </>
  );
};

export default S57;
