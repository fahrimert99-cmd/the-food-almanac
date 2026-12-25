// Sahne 44 — kızartma ara sıra, her gün fırın/haşlama/buhar/mikrodalga.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b2 = K(2, "Choose"), b3 = K(3, "US studies");
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(1, "fries")} capa={[960, 260]} konum={[520, 220]} metin="FRIES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "occasional")} bitis={b3 - 0.2} capa={[1100, 440]} konum={[1090, 590]} metin="OCCASIONAL TREAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "everyday")} capa={[520, 770]} konum={[300, 380]} metin="EVERYDAY" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={700} />
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik?.satirlar ?? []} x={1850} y={180} boyut={104} hiza="sag" />
      <Liste t={t} isaret="onay" x={1440} y={420} aralik={100} boyut={40} genislik={430} ogeler={[
        { bas: K(2, "baked"), metin: "Baked", bitis: b3 - 0.2 },
        { bas: K(2, "boiled"), metin: "Boiled", bitis: b3 - 0.2 },
        { bas: K(2, "steamed"), metin: "Steamed", bitis: b3 - 0.2 },
        { bas: K(2, "microwaved"), metin: "Microwaved", bitis: b3 - 0.2 },
      ]} />
      <VurguRozet t={t} bas={b3} vurgu="US STUDIES" x={1600} y={420} boyut={70} genislik={460} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(3, "fries")} vurgu="FRIES" x={1600} y={550} boyut={76} genislik={460} renk={RENK.mercan}
        not="vs baked, boiled or mashed" />
      <VurguRozet t={t} bas={K(3, "clearest")} vurgu="CLEAREST" not="difference" x={1600} y={730} boyut={70} genislik={460} />
    </>
  );
};

export default S44;
