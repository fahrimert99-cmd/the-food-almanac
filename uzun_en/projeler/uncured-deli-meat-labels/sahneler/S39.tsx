import React from "react";
import { Kamera, Liste, Not, Panel, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Boş hastane odası solda; sağda sakin sayılar ve iki neden
const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      {/* pencere alt kenarı 1030: görselin altındaki sahte imza dışarıda */}
      <Kamera gorsel="tam/39" sinirla={false} pencere={kameraYolu(t, s.sure, [270, 40, 1760], [300, 58, 1700])}>
        {/* duvardaki yazılı pano: düz kapak */}
        <div style={{ position: "absolute", left: 898, top: 322, width: 80, height: 76, background: "#DDD8CC", border: "2px solid #5A524A" }} />
      </Kamera>
      <Panel a={1} genislik={880} />
      <Not t={t} bas={K(0, "hospital")} metin="HOSPITAL CARE: ALMOST ALWAYS" x={1520} y={180} genislik={720} hiza="orta" boyut={34} agirlik={800} />
      <VurguRozet t={t} bas={K(0, "1 in 6")} vurgu="≈ 1 IN 6" not="older adults who get it die" x={1520} y={260} genislik={500}
        boyut={120} renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "immune") - 0.2} metin="Why age matters" x={1520} y={570} hiza="orta" boyut={30} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={1230} y={650} aralik={120} boyut={36} genislik={660} isaret="nokta" ogeler={[
        { bas: K(1, "immune"), metin: "Weaker immune system", renk: RENK.altin },
        { bas: K(1, "protective stomach"), metin: "Less protective stomach acid", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S39;
