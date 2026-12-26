import React from "react";
import { Baslik, Kamera, Liste, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

// Uyarı payı: yalnızca 19 ölüm, tek ölçüm, karıştırıcı farklar
const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        {/* sağ alttaki imza kâğıt yamayla örtülür */}
        <div style={{ position: "absolute", left: 1010, top: 920, width: 160, height: 120,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 65%, ${kagit(0)} 100%)` }} />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "Before anyone")} metin={b.satirlar[0]} x={1530} y={170} boyut={92} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "19")} vurgu={b.vurgu!} not={b.not} x={1530} y={250} boyut={170} genislik={460} />
      <Liste t={t} x={1225} y={610} boyut={34} aralik={110} genislik={660} isaret="nokta" ogeler={[
        { bas: K(1, "recorded just once"), metin: "Recorded just once", renk: RENK.altin },
        { bas: K(1, "other differences"), metin: "Other differences may explain part", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S39;
