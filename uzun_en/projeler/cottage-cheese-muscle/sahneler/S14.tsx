// Sahne 14 — 2016 çalışması: akşam egzersizi yanıtı artırdı.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kagit, kameraYolu,
  kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1780])}>
        {/* ayakkabı dilindeki sahte yazı örtülür */}
        <div style={{ position: "absolute", left: 428, top: 522, width: 70, height: 44, transform: "rotate(-22deg)",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #d9d5ca 0%, #d9d5ca 70%, rgba(217,213,202,0) 100%)" }} />
        <Etiket t={t} bas={K(1, "exercised")} capa={[520, 760]} konum={[300, 910]} metin="EVENING ACTIVITY" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} taraf="sag" genislik={860} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "added a clue") - 0.6} satirlar={["EXERCISE", "FIRST"]} x={1470} y={200} boyut={110} hiza="orta" />
      <Liste t={t} x={1150} y={440} boyut={36} aralik={80} isaret="nokta" genislik={720} ogeler={[
        { bas: K(1, "23 older men"), metin: "23 older men" },
        { bas: K(1, "40 grams"), metin: "40 g casein at bedtime" },
        { bas: K(1, "exercised"), metin: "Exercised that evening" },
      ]} />
      <VurguRozet t={t} bas={K(1, "30 percent")} vurgu="≈ 30%" not="faster muscle protein building overnight" x={1470} y={700} genislik={600} />
    </>
  );
};

export default S14;
