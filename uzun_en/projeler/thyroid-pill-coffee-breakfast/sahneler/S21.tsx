// Sahne 21 — sonraki deneme (42 hasta): kahvaltıyla TSH daha yüksek; bekleyemeyene seçenek, sık kontrol.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const tYazar = K(1, "authors");
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1830])}>
        <Etiket t={t} bas={K(0, "breakfast")} capa={[735, 780]} konum={[1010, 880]} metin="WITH BREAKFAST" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "A later")} metin="WITH FOOD" x={1430} y={240} boyut={140} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "42")} vurgu="42" not="patients" x={1430} y={370} genislik={340} boyut={140} bitis={tYazar - 0.3} />
      <Not t={t} bas={K(0, "higher")} metin="Higher TSH with breakfast than fasting" x={1430} y={660} boyut={42} hiza="orta" genislik={700}
        agirlik={800} bitis={tYazar - 0.3} />
      <Liste t={t} x={1150} y={400} aralik={120} boyut={38} isaret="onay" genislik={720} ogeler={[
        { bas: K(1, "option"), metin: "Still an option" },
        { bas: K(1, "struggle"), metin: "If waiting is hard", renk: RENK.altin },
        { bas: K(1, "closer"), metin: "With closer checkups", renk: RENK.lacivert },
      ]} />
      <Not t={t} bas={K(1, "checkups")} metin={m.baslik!.not!} x={1430} y={790} boyut={30} hiza="orta" genislik={700} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S21;
