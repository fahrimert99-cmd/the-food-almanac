// Sahne 46 — 2015 öncesi tava: temkinli tercih
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const c = K(1, "cautious");
  return (
    <AbsoluteFill>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [20, 11, 1880], [90, 45, 1760])}>
        <Etiket t={t} bas={K(0, "old enough")} capa={[975, 300]} konum={[1660, 240]} metin="AN OLD PAN" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "2015")} vurgu="<2015" not="made before 2015?" x={250} y={300} genislik={380} />
      <Not t={t} bas={K(0, "don't know")} metin="unknown how it was made" x={180} y={530} boyut={30} hiza="orta" genislik={240} />
      <Baslik t={t} bas={c} metin="CAUTIOUS" x={1660} y={520} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={c + 0.15} metin="CHOICE" x={1660} y={615} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "not a proven")} metin="not a proven necessity" x={1660} y={680} boyut={30} hiza="orta" genislik={420} />
    </AbsoluteFill>
  );
};
export default S46;
