// Sahne 41 — huzurevi çalışmasının sınırları: sağda uyarı listesi, sonda ölüm farkı yok.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const c1 = c[1].bas, c2 = c[2].bas;
  const kes = c1 - 0.25;
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [290, 60, 1850], [330, 85, 1800])} sinirla={false}>
        <Etiket t={t} bas={K(0, "cheese was")} bitis={kes} capa={[1320, 610]} konum={[1340, 900]} metin="CHEESE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "one of the foods")} bitis={kes} capa={[1090, 260]} konum={[760, 190]} metin="MILK" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "foods")} bitis={kes} capa={[700, 520]} konum={[500, 320]} metin="YOGURT" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={760} />
      <Baslik t={t} bas={0.3} metin="THE CAVEATS" x={1860} y={200} boyut={80} hiza="sag" renk={RENK.lacivert} />
      <Liste t={t} x={1390} y={300} aralik={104} boyut={30} genislik={500} isaret="nokta" ogeler={[
        { bas: K(0, "frail residents"), metin: "Frail residents", renk: RENK.altin, bitis: kes },
        { bas: K(0, "too little"), metin: "Low calcium and protein", renk: RENK.altin, bitis: kes },
        { bas: K(0, "only one"), metin: "Cheese was one food", renk: RENK.altin, bitis: kes },
        { bas: K(0, "dairy groups"), metin: "Dairy-group funding", renk: RENK.mercan, bitis: kes },
      ]} />
      <Baslik t={t} bas={K(1, "may not apply")} metin="MAY NOT APPLY" x={1860} y={340} boyut={68} hiza="sag" renk={RENK.mercan} />
      <Not t={t} bas={K(1, "living at home")} metin="People living at home" x={1860} y={400} hiza="sag" />
      <Not t={t} bas={K(1, "plenty of dairy")} metin="who eat plenty of dairy" x={1860} y={448} hiza="sag" />
      <VurguRozet t={t} bas={c2 + 0.1} vurgu="NO DIFFERENCE" not="in deaths between groups" x={1640} y={590} boyut={64}
        genislik={440} renk={RENK.lacivert} />
    </>
  );
};

export default S41;
