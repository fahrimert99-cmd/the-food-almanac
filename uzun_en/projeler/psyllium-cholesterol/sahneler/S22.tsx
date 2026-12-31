// Sahne 22 — jel geri dönüşümü bozar; karaciğer daha çok kolesterol çeker.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(0, "psyllium gel")} capa={[450, 640]} konum={[1100, 880]} metin="PSYLLIUM GEL" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={760} opak={0.85} />
      <BaslikBlok t={t} bas={K(1, "liver")} satirlar={s.meta.baslik!.satirlar} x={1560} y={230} boyut={100} hiza="orta" />
      <Liste t={t} x={1270} y={470} boyut={38} aralik={104} genislik={600} isaret="sayi" ogeler={[
        { bas: K(0, "disturbs"), metin: "Recycling is disturbed", renk: RENK.altin },
        { bas: K(1, "make more bile"), metin: "Liver makes more bile", renk: RENK.altin },
        { bas: K(1, "pulls more"), metin: "Pulls more cholesterol", renk: RENK.yesil },
      ]} />
      <AdimAkisi t={t} x={1560} y={850} boyut={24} numarali={false} adimlar={[
        { bas: K(1, "circulation"), metin: "CIRCULATION", renk: RENK.mercan },
        { bas: K(1, "circulation") + 0.3, metin: "LIVER", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S22;
