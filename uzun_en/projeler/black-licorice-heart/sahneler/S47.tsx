// Sahne 47: bitkisel olması yumuşak olduğu anlamına gelmez
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "higher-risk groups"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1820])}>
        <Etiket t={t} bas={K(1, "glycyrrhizin")} capa={[590, 560]} konum={[280, 500]} metin="GLYCYRRHIZIN" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "licorice root")} capa={[700, 700]} konum={[300, 640]} metin="LICORICE ROOT" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "herbal")} satirlar={["HERBAL IS NOT", "ALWAYS GENTLE"]} x={50} y={170} boyut={72} />
      <div style={{ position: "absolute", left: 1400, top: 90 + 60, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="HIGHER-RISK GROUPS" renk={RENK.lacivert} boyut={32} />
      </div>
      <VurguRozet t={t} bas={K(1, "even small amounts")} vurgu="SMALL" not="amounts can matter" x={1730} y={230} genislik={330} boyut={84} />
      <VurguRozet t={t} bas={K(1, "severe side effects")} vurgu="SEVERE" not="side effects reported" x={1730} y={480} genislik={330}
        boyut={84} renk={RENK.mercan} />
    </>
  );
};

export default S47;
