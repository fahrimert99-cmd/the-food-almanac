// Sahne 44 — yağ oranı ve sade seçim; panel solda.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMeyve = K(2, "flavored") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Etiket t={t} bas={K(2, "plain")} capa={[900, 560]} konum={[960, 120]} metin="PLAIN" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "choose")} metin="3. FAT LEVEL" x={60} y={150} boyut={74} renk={RENK.koyuYesil} />
      <Liste t={t} x={60} y={240} aralik={76} boyut={32} isaret="onay" genislik={380} ogeler={[
        { bas: K(1, "Fat-free"), metin: "FAT-FREE", bitis: tMeyve },
        { bas: K(1, "1 percent"), metin: "1%", bitis: tMeyve },
        { bas: K(1, "2 percent"), metin: "2%", bitis: tMeyve },
      ]} />
      <Not t={t} bas={K(1, "less saturated")} bitis={tMeyve} metin="Less saturated fat than 4%" x={60} y={480} boyut={30} genislik={340} agirlik={800} />
      <Not t={t} bas={K(2, "safer pick")} metin="Plain is the safer pick" x={60} y={250} boyut={34} genislik={360} agirlik={800} />
      <Not t={t} bas={K(2, "may add")} metin="Flavored or fruit cups may add sugar" x={1430} y={230} boyut={34} genislik={420} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S44;
