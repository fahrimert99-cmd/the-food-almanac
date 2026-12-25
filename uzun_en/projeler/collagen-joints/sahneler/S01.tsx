// Sahne 1 — kahveye kolajen; sağdaki boş kağıtta 35 çalışma.
import React from "react";
import { Etiket, Hap, KaynakEtiketi, Kamera, Baslik, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const [sc, al] = pop(t, K(1, "eased pain"), 0.55);
  const p = eout(ilerle(t, K(1, "A review"), 0.6));
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1760], [0, 0, 1710])}>
        <Etiket t={t} bas={K(0, "collagen")} capa={[505, 415]} konum={[200, 300]} metin="COLLAGEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "coffee")} capa={[520, 800]} konum={[840, 760]} metin="COFFEE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "sore knees")} bitis={K(1, "A review")} capa={[470, 560]} konum={[1350, 540]} metin="FOR SORE KNEES?" renk={RENK.lacivert} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} bas={K(1, "A review")} metin={m.etiket} />}
      <div style={{ position: "absolute", left: 1150, top: 210, width: 200 * p, height: 6, background: RENK.altin }} />
      <Baslik t={t} bas={K(1, "35 trials")} metin={m.baslik!.satirlar[0]} x={1145} y={320} boyut={150} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "people with osteoarthritis")} metin={m.baslik!.not!} x={1150} y={430} boyut={36} genislik={700} />
      <div style={{ position: "absolute", left: 1150, top: 620, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="LESS PAIN, ON AVERAGE" renk={RENK.yesil} boyut={34} />
      </div>
    </>
  );
};

export default S01;
