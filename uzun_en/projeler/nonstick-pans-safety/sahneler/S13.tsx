// Sahne 13 — başlıca PFOA kaynakları: yiyecek ve içme suyu.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCok = K(0, "most people"), tKay = K(0, "main sources"), tPfoa = K(0, "PFOA"), tYemek = K(0, "contaminated food");
  const tSu = K(0, "drinking water"), tKurum = K(0, "federal");
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [80, 30, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={tYemek} capa={[1300, 500]} konum={[1650, 240]} metin="CONTAMINATED FOOD" renk={RENK.mercan} />
        <Etiket t={t} bas={tSu} capa={[660, 740]} konum={[330, 720]} metin="DRINKING WATER" renk={RENK.mercan} />
      </Kamera>
      <Not t={t} bas={tCok} metin="For most people" x={80} y={240} boyut={38} agirlik={800} renk={RENK.altin} />
      <Baslik t={t} bas={tKay} metin="MAIN SOURCES" x={80} y={350} boyut={82} renk={RENK.lacivert} />
      <Baslik t={t} bas={tPfoa} metin="OF PFOA" x={80} y={450} boyut={82} renk={RENK.koyuYesil} />
      <Not t={t} bas={tPfoa + 0.5} metin="usually" x={80} y={510} boyut={34} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tKurum} y={870} />}
    </>
  );
};

export default S13;
