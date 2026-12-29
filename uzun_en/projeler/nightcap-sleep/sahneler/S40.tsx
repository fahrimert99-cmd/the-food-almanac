// Ciddi risk: ilaç grupları listesi (sağ boş kâğıt), sonunda iki tehlike.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "with alcohol")} capa={[610, 900]} konum={[240, 870]} metin="ALCOHOL" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "serious")} satirlar={s.meta.baslik!.satirlar} x={1080} y={190} boyut={108} renkler={[RENK.mercan]} />
      <Not t={t} bas={K(0, "anxiety")} metin="ANXIETY MEDICINES" x={1080} y={300} boyut={32} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1080} y={355} aralik={72} boyut={38} isaret="nokta" genislik={700} ogeler={[
        { bas: K(0, "alprazolam"), metin: "Alprazolam", renk: RENK.mercan },
        { bas: K(0, "lorazepam"), metin: "Lorazepam", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={K(0, "strong pain")} metin="STRONG PAIN MEDICINES" x={1080} y={525} boyut={32} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1080} y={580} boyut={38} isaret="nokta" genislik={700} ogeler={[
        { bas: K(0, "oxycodone"), metin: "Oxycodone", renk: RENK.mercan },
      ]} />
      <VurguRozet t={t} bas={K(0, "overdose")} vurgu="OVERDOSE" x={1240} y={720} genislik={340} boyut={64} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "trouble")} vurgu="BREATHING" not="trouble" x={1630} y={720} genislik={380} boyut={64} renk={RENK.mercan} />
    </>
  );
};

export default S40;
