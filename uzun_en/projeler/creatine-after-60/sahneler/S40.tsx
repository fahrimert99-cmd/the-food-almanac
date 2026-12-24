// Sahne 40 — güven verici ama sınırlı: kısa çalışmalar, böbrek hastası olmayanlar.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tInc = K(2, "A 2023 review");
  const cikis = tInc - 0.35;
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(1, "short")} bitis={cikis} capa={[1262, 700]} konum={[1665, 440]} metin="SHORT STUDIES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "without kidney disease")} bitis={cikis} capa={[610, 620]} konum={[260, 790]} metin="NO KIDNEY DISEASE" renk={RENK.yesil} boyut={26} />
        <Etiket t={t} bas={K(2, "existing kidney problems")} capa={[640, 500]} konum={[265, 420]} metin="KIDNEY PROBLEMS" renk={RENK.mercan} boyut={27} />
      </Kamera>
      <Baslik t={t} bas={K(0, "reassuring")} bitis={c1(s)} metin="REASSURING," x={60} y={330} boyut={76} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "with a limit")} bitis={c1(s)} metin="WITH A LIMIT" x={60} y={424} boyut={76} renk={RENK.altin} />
      <KaynakEtiketi t={t} bas={tInc} metin={s.meta.etiket!} />
      <Not t={t} bas={K(2, "similar view")} bitis={K(2, "existing kidney problems") - 0.2} metin="A SIMILAR VIEW" x={62} y={340} boyut={36} agirlik={800} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "still need")} metin="STILL NEEDS" x={60} y={700} boyut={64} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "studied")} metin="STUDY" x={60} y={790} boyut={64} renk={RENK.mercan} />
    </>
  );
};
const c1 = (s: SP["s"]) => s.cumleler[1].bas + 0.6;

export default S40;
