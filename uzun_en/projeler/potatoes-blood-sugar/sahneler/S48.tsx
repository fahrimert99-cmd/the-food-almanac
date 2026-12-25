// Sahne 48 — ekstralar: ağır soslar yerine yoğurt + frenk soğanı, kabuk kalsın.
import React from "react";
import { AbsoluteFill, BaslikBlok, Etiket, Img, Liste, Panel, RENK, SP, VurguRozet, einout, eout, ilerle, kelimeZamani, staticFile } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b3 = K(3, "Try");
  const z = einout(ilerle(t, 0, s.sure + 0.7));
  return (
    <AbsoluteFill style={{ backgroundColor: "#F5F5ED" }}>
      {/* patates sola kaydırılır, sağ sütun yazılara kalır */}
      <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 0.05 * z})`, transformOrigin: "36% 55%" }}>
        <Img src={staticFile("img/tam/48.jpg")} style={{ position: "absolute", left: -270, top: 0, width: 1920, height: 1080 }} />
        <Etiket t={t} bas={b3 + 0.3} capa={[640, 370]} konum={[300, 240]} metin="GREEK YOGURT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "chives")} capa={[700, 280]} konum={[1040, 175]} metin="CHIVES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "skin")} capa={[900, 590]} konum={[1150, 720]} metin="SKIN ON" renk={RENK.altin} />
      </div>
      <Panel a={eout(ilerle(t, 0, 0.3))} genislik={660} opak={0.97} />
      <BaslikBlok t={t} bas={K(1, "Watch")} bitis={b3 - 0.2} satirlar={["WATCH THE", "EXTRAS"]} x={1600} y={180} boyut={92} hiza="orta" />
      <Liste t={t} isaret="nokta" x={1430} y={400} aralik={92} boyut={40} genislik={430} ogeler={[
        { bas: K(2, "Sour cream"), metin: "Sour cream", renk: RENK.mercan, bitis: b3 - 0.2 },
        { bas: K(2, "butter"), metin: "Butter", renk: RENK.mercan, bitis: b3 - 0.2 },
        { bas: K(2, "bacon"), metin: "Bacon", renk: RENK.mercan, bitis: b3 - 0.2 },
        { bas: K(2, "salt"), metin: "Salt", renk: RENK.mercan, bitis: b3 - 0.2 },
      ]} />
      <VurguRozet t={t} bas={K(2, "heavy")} bitis={b3 - 0.2} vurgu="HEAVY MEAL" x={1600} y={800} boyut={70} genislik={460} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={b3} satirlar={["TRY", "INSTEAD"]} x={1600} y={270} boyut={100} hiza="orta" />
      <Liste t={t} isaret="onay" x={1350} y={520} aralik={110} boyut={38} genislik={530} ogeler={[
        { bas: K(3, "plain Greek"), metin: "Plain Greek yogurt" },
        { bas: K(3, "chives"), metin: "Chives" },
        { bas: K(3, "leave the skin"), metin: "Leave the skin on" },
        { bas: K(3, "more to chew"), metin: "A bit more to chew" },
      ]} />
    </AbsoluteFill>
  );
};

export default S48;
