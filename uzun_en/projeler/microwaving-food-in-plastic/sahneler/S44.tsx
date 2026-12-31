// Sahne 44 — bir: ısıtmadan önce cama ya da seramiğe al.
import React from "react";
import { ANTON, BaslikBlok, Kamera, Liste, Panel, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "One"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      {/* sağdaki sert kenarı örter */}
      <Panel a={1} taraf="sag" genislik={1060} opak={1} />
      <div style={{ position: "absolute", left: 1500, top: 180, width: 120, height: 120, borderRadius: "50%", background: RENK.altin,
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 70,
        transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>1</div>
      <BaslikBlok t={t} bas={K(1, "Move food")} satirlar={s.meta.baslik!.satirlar} x={1500} y={340} boyut={108} hiza="orta" />
      <Liste t={t} x={1240} y={590} aralik={100} boyut={36} genislik={640} isaret="onay" ogeler={[
        { bas: K(1, "glass or"), metin: "Glass" },
        { bas: K(1, "ceramic"), metin: "Ceramic" },
        { bas: K(2, "plastic containers"), metin: "Plastic: cold storage OK", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S44;
