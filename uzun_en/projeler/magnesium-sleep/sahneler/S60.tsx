// Sahne 60 — önce danış (böbrek, ilaç), sonra CBT-I.
import React from "react";
import { Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cikis = s.cumleler[1].bas - 0.15;
  return (
    <>
      {/* pencere kâğıt kenarlarını dışarıda bırakır */}
      <Kamera gorsel="tam/60" pencere={kameraYolu(t, s.sure, [132, 106, 1470], [150, 118, 1420])} />
      <VurguRozet t={t} bas={K(0, "Check first")} bitis={cikis} vurgu="CHECK FIRST" x={1540} y={170} genislik={620} boyut={92}
        renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "kidney")} bitis={cikis} vurgu="KIDNEY PROBLEMS" x={1540} y={390} genislik={620} boyut={60}
        renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "regular medicines")} bitis={cikis} vurgu="REGULAR MEDICINES" x={1540} y={530} genislik={620} boyut={60}
        renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "long-lasting")} vurgu="LONG-LASTING" not="insomnia" x={1540} y={200} genislik={620} boyut={92}
        renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "CBT-I")} vurgu="ASK ABOUT CBT-I" x={1540} y={440} genislik={660} boyut={76} renk={RENK.koyuYesil} />
    </>
  );
};

export default S60;
