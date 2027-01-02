import React from "react";
import { Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Tava: haftalık miktar, haplar ise soru işareti (kırpım tava sapındaki sahte yazıyı dışarıda bırakır)
const S62: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/62" pencere={kameraYolu(t, s.sure, [450, 140, 1290], [480, 158, 1240])} />
      <VurguRozet t={t} bas={K(0, "cup and a half")} vurgu="≈ 1½ CUPS" not="cooked, a week" x={340} y={50} genislik={520} boyut={88} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "low-calorie")} vurgu="LOW-CALORIE" not="pleasant habit for many" x={930} y={70} genislik={500} boyut={68} />
      <VurguRozet t={t} bas={K(1, "Pills")} vurgu="PILLS?" not="a bigger question" x={1570} y={110} genislik={440} boyut={88} renk={RENK.mercan} />
    </>
  );
};
export default S62;
