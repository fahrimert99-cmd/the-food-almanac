// Sahne 12 — DNA hasarı.
import React from "react";
import { AdimAkisi, Etiket, Ikon, Kamera, KaynakEtiketi, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tH = K(0, "HCAs"), tP = K(0, "PAHs"), tHasar = K(0, "damage"), tKod = K(0, "instruction code");
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={tH} capa={[1230, 500]} konum={[1180, 270]} metin="HCAs" renk={RENK.altin} />
        <Etiket t={t} bas={tP} capa={[1500, 520]} konum={[1570, 270]} metin="PAHs" renk={RENK.altin} />
        <Parcaciklar t={t} bas={tHasar - 0.2} kaynak={[1100, 560]} hedef={[600, 480]} adet={28} aralik={0.08} omur={1.5}
          kavis={-160} renk={RENK.mercan} boyut={8} yayilma={60} hedefYayilma={120} tohum="d12" />
        <Etiket t={t} bas={tKod} capa={[470, 250]} konum={[880, 190]} metin="INSTRUCTION CODE" renk={RENK.altin} />
      </Kamera>
      <Ikon t={t} bas={tHasar + 0.3} ad="uyari" x={590} y={470} zemin={RENK.mercan} boyut={100} />
      <div style={{ opacity: sol(t, c[1].bas - 0.1) }}>
        <Etiket t={t} bas={K(0, "DNA")} capa={[610, 700]} konum={[870, 860]} metin="DNA" renk={RENK.altin} />
      </div>
      <AdimAkisi t={t} x={1160} y={830} boyut={32} numarali={false} adimlar={[
        { bas: c[1].bas, metin: "DNA DAMAGE", renk: RENK.mercan },
        { bas: K(1, "cancer"), metin: "CANCER CAN BEGIN", renk: RENK.lacivert },
      ]} />
      <Not t={t} bas={K(1, "one of the ways")} metin="one of the ways" x={1160} y={873} boyut={32} hiza="orta" genislik={400} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};
export default S12;
