// Sahne 45: üçüncü adım, hareket. Bank solda, sağdaki boş kâğıtta başlık ve liste.
import React from "react";
import { AbsoluteFill, BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik ?? { satirlar: ["WALK AND", "LIFT"], vurgu: "2–3 DAYS", not: "of strength work a week" };
  const tMove = K(1, "Move"), tWalk = K(2, "Brisk walking"), tBand = K(2, "bands"), tWei = K(2, "weights"), tGun = K(2, "two to three");
  const tMix = K(3, "A mix"), tLow = K(4, "With low"), tCheck = K(4, "check with");
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={tWalk} capa={[470, 690]} konum={[330, 560]} metin="WALKING SHOES" renk={RENK.yesil} />
        <Etiket t={t} bas={tBand} capa={[290, 830]} konum={[570, 930]} metin="BANDS" renk={RENK.mercan} />
        <Etiket t={t} bas={tWei} capa={[800, 630]} konum={[900, 480]} metin="WEIGHTS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={tMove} bitis={tMix - 0.2} satirlar={b.satirlar} x={1240} y={230} boyut={130} />
      <VurguRozet t={t} bas={tGun} bitis={tMix - 0.2} vurgu={b.vurgu ?? ""} not={b.not} x={1540} y={520} genislik={560} boyut={116} />
      <BaslikBlok t={t} bas={tMix} bitis={tLow - 0.2} satirlar={["A MIX OF", "BOTH"]} x={1240} y={270} boyut={110} />
      <Liste t={t} x={1240} y={560} boyut={42} isaret="onay" genislik={620}
        ogeler={[
          { bas: K(3, "build bone"), metin: "Helps build bone", bitis: tLow - 0.2 },
          { bas: K(3, "prevent falls"), metin: "Helps prevent falls", bitis: tLow - 0.2 },
        ]} />
      <BaslikBlok t={t} bas={tLow} satirlar={["LOW BONE", "DENSITY?"]} x={1240} y={330} boyut={120} renkler={["#1B2A41", "#CC5842"]} />
      <Not t={t} bas={tCheck} metin="Check with your doctor first." x={1240} y={620} boyut={40} genislik={620} />
    </AbsoluteFill>
  );
};

export default S45;
