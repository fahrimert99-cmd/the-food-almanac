// Sahne 44: ikinci adım, D vitamini. Besinler etiketlenir, sağda günlük öneri, sonunda doktor uyarısı.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tD = K(1, "vitamin D"), tRec = K(2, "600"), t70 = K(2, "up to age 70"), t800 = K(2, "800"), tDok = K(3, "Ask your doctor"), tHap = K(3, "high dose");
  const aP = eout(ilerle(t, tRec - 0.5, 0.7));
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [40, 20, 1880], [150, 80, 1740])}>
        <Etiket t={t} bas={tD} bitis={tRec - 0.3} capa={[800, 730]} konum={[560, 910]} metin="SALMON" renk={RENK.mercan} />
        <Etiket t={t} bas={tD + 0.35} bitis={tRec - 0.3} capa={[1190, 710]} konum={[1420, 900]} metin="EGG" renk={RENK.altin} />
        <Etiket t={t} bas={tD + 0.7} bitis={tRec - 0.3} capa={[1140, 330]} konum={[880, 200]} metin="MILK" renk={RENK.yesil} />
        <Etiket t={t} bas={tHap} capa={[1330, 560]} konum={[1040, 260]} metin="HIGH DOSE? ASK" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={tD} bitis={tRec - 0.3} metin="VITAMIN D" x={1420} y={230} boyut={96} renk={RENK.koyuYesil} />
      <Panel a={aP * sol(t, tDok - 0.2)} genislik={760} />
      <Baslik t={t} bas={tRec - 0.2} bitis={tDok - 0.2} metin="VITAMIN D A DAY" x={1520} y={230} boyut={66} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={tRec} bitis={tDok - 0.2} vurgu="600 IU" not="up to age 70" x={1520} y={320} genislik={440} />
      <VurguRozet t={t} bas={t800} bitis={tDok - 0.2} vurgu="800 IU" not="after age 70" x={1520} y={590} renk={RENK.koyuYesil} genislik={440} />
      <Panel a={eout(ilerle(t, tDok, 0.6))} taraf="sol" genislik={860} />
      <Liste t={t} x={90} y={430} boyut={40} isaret="onay" genislik={660}
        ogeler={[{ bas: tDok, metin: "Ask your doctor first" }, { bas: tHap, metin: "Before high dose pills", renk: RENK.altin }]} />
    </AbsoluteFill>
  );
};

export default S44;
