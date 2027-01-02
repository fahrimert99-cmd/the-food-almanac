import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYag = K(0, "trim extra fat"), tYagsiz = K(0, "leaner cuts"), c2 = s.cumleler[1].bas;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [90, 50, 1750], [0, 0, 1900])}>
        <Etiket t={t} bas={tYag} capa={[975, 590]} konum={[1500, 880]} metin="TRIM EXTRA FAT" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={tYagsiz} capa={[530, 560]} konum={[330, 350]} metin="LEANER CUTS" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "calm")} bitis={c2 - 0.2} metin="CALM FLARE-UPS" x={80} y={180} boyut={110} renk={RENK.koyuYesil} />
      <div style={{ opacity: sol(t, 1e9) }}>
        <AdimAkisi t={t} x={700} y={160} boyut={30} numarali={false} adimlar={[
          { bas: K(1, "less fat"), metin: "LESS FAT", renk: RENK.altin },
          { bas: K(1, "dripping"), metin: "LESS DRIPPING", renk: RENK.altin },
          { bas: K(1, "less smoke"), metin: "LESS SMOKE", renk: RENK.yesil },
        ]} />
      </div>
    </>
  );
};

export default S42;
