// Videonun iki sorusu: ne kadar denendi, nasıl güvenle yenir
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
      <Etiket t={t} bas={K(0, "how much")} capa={[440, 540]} konum={[360, 250]} metin="HOW MUCH WAS TESTED?" renk={RENK.altin} />
      <Etiket t={t} bas={K(0, "how to eat")} capa={[1330, 660]} konum={[1540, 320]} metin="HOW TO EAT IT SAFELY" renk={RENK.yesil} />
    </Kamera>
  );
};

export default S03;
