// Sahne 30 — ürik asit hedefi: sağda hedef rozeti, ilk ilaç ve doz ayarı adımları.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDoz = c[1].bas;
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1780])}>
        <Etiket t={t} bas={K(0, "medicine")} capa={[860, 520]} konum={[870, 190]} metin="MEDICINE" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} taraf="sag" genislik={940} />
      <BaslikBlok t={t} bas={K(0, "lowering uric acid")} satirlar={b.satirlar} x={1470} y={190} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "below 6")} vurgu={b.vurgu!} not={b.not} x={1470} y={280} genislik={440} boyut={150} />
      <Liste t={t} x={1210} y={600} boyut={36} isaret="onay" genislik={660}
        ogeler={[{ bas: K(0, "allopurinol"), metin: "ALLOPURINOL: FIRST CHOICE", renk: RENK.altin, bitis: tDoz - 0.4 }]} />
      <Liste t={t} x={1230} y={580} boyut={36} aralik={100} genislik={640}
        ogeler={[
          { bas: K(1, "starts low"), metin: "START LOW" },
          { bas: K(1, "adjusted"), metin: "ADJUST BY BLOOD TEST" },
          { bas: K(1, "reach that target"), metin: "REACH THE TARGET" },
        ]} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S30;
