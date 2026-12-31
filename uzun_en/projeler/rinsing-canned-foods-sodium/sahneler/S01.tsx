// Sahne 1 — süzgeçteki fasulye; sağ boşlukta başlık, adımlar ve –41% rozeti.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1790])}>
        <Etiket t={t} bas={K(0, "canned beans")} capa={[680, 620]} konum={[990, 800]} metin="CANNED BEANS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "rinse")} satirlar={b.satirlar} x={1480} y={240} boyut={124} hiza="orta" />
      <Not t={t} bas={K(0, "get rid of salt")} metin="to get rid of salt?" x={1480} y={310} boyut={42} hiza="orta" genislik={700} />
      <AdimAkisi t={t} x={1480} y={460} boyut={34} adimlar={[
        { bas: K(1, "draining"), metin: "DRAIN", renk: RENK.yesil },
        { bas: K(1, "rinsing"), metin: "RINSE", renk: RENK.koyuYesil },
      ]} />
      <VurguRozet t={t} bas={K(1, "41")} vurgu={b.vurgu!} not={`about · ${b.not}`} x={1480} y={560} genislik={520} boyut={180} />
      <KaynakEtiketi t={t} metin={m.etiket!} bas={K(1, "university test")} />
    </>
  );
};

export default S01;
