// Sahne 51
import React from "react";
import { Etiket, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" sinirla={false} pencere={kameraYolu(t, s.sure, [260, 0, 1920], [280, 14, 1870])}>
        <Etiket t={t} bas={K(1, "sleep studies")} bitis={K(2, "direction")} capa={[800, 340]} konum={[520, 140]} metin="SLEEP STUDIES" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "honest note") - 0.2, 0.6))} genislik={700} opak={0.94} />
      <VurguRozet t={t} bas={K(0, "honest")} vurgu="HONEST NOTE" x={1630} y={170} genislik={470} boyut={64} renk={RENK.lacivert} />
      <Liste t={t} x={1365} y={360} aralik={100} boyut={33} isaret="nokta" genislik={500} ogeler={[
        { bas: K(1, "mostly small"), metin: "Mostly small", renk: RENK.altin },
        { bas: K(1, "short"), metin: "Mostly short", renk: RENK.altin },
        { bas: K(1, "younger"), metin: "Many in younger people", renk: RENK.altin },
        { bas: K(1, "cannot tell"), metin: "Your response may differ", renk: RENK.altin },
      ]} />
      <VurguRozet t={t} bas={K(2, "consistent")} vurgu="CONSISTENT" not="the direction of the findings" x={1630} y={780} genislik={470} boyut={66} renk={RENK.koyuYesil} />
    </>
  );
};

export default S51;
