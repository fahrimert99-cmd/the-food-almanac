// Sahne 36 — rafine nişasta ve şekerle değiştirmek riski düşürmüyor.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Panel, RENK, SP, VurguRozet, AdimAkisi, eout, ilerle, kameraYolu, kelimeZamani, kagit } from "../kutuphane";

// görsel kenarlarını kâğıda yumuşatır (dikiş izi kalmasın)
const Kenar: React.FC = () => (
  <>
    {["right", "left", "bottom", "top"].map((y) => (
      <div key={y} style={{ position: "absolute", left: -2, top: -2, width: 1924, height: 1084,
        background: `linear-gradient(to ${y}, ${kagit(1)} 0px, ${kagit(0)} 90px)` }} />
    ))}
  </>
);

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/36" sinirla={false} pencere={kameraYolu(t, s.sure, [-390, 5, 1960], [-370, 20, 1900])}>
        <Kenar />
        <Etiket t={t} bas={K(1, "refined starches")} capa={[640, 560]} konum={[530, 220]} metin="REFINED STARCHES" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "sugar")} capa={[1180, 380]} konum={[1390, 230]} metin="SUGAR" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.05, 0.5))} taraf="sol" genislik={660} opak={0.95} />
      <BaslikBlok t={t} bas={K(0, "replace it with")} satirlar={["WHAT YOU", "SWAP IN", "COUNTS"]} x={60} y={380} boyut={84} />
      <AdimAkisi t={t} x={960} y={900} boyut={30} numarali={false} adimlar={[
        { bas: K(1, "swapping saturated fat"), metin: "SATURATED FAT", renk: RENK.altin },
        { bas: K(1, "refined starches"), metin: "STARCHES + SUGAR", renk: RENK.mercan },
      ]} />
      <VurguRozet t={t} bas={K(1, "not linked")} vurgu="NOT LINKED" not="to lower heart risk" x={260} y={640} genislik={420} boyut={70} renk={RENK.mercan} />
    </>
  );
};

export default S36;
