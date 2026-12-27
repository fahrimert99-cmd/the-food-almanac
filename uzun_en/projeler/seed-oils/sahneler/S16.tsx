// Sahne 16 — bağlantı kanıt değildir: solda panel, sağda banktaki yağ şişesi.
import React from "react";
import { Baslik, Etiket, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bit = c[2].bas - 0.1;
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [40, 10, 1770], [80, 20, 1730])}>
        <Etiket t={t} bas={K(2, "this fat")} capa={[1470, 560]} konum={[1330, 250]} metin="THIS FAT" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sol" genislik={1060} opak={0.96} />
      <div style={{ opacity: sol(t, bit) }}>
        <Baslik t={t} bas={K(0, "link")} metin="A LINK," x={90} y={290} boyut={140} renk={RENK.lacivert} />
        <Baslik t={t} bas={K(0, "not proof")} metin="NOT PROOF" x={90} y={460} boyut={140} renk={RENK.mercan} />
      </div>
      <Not t={t} bas={K(1, "People")} bitis={bit} metin="People with higher levels" x={94} y={590} boyut={42} />
      <Not t={t} bas={K(1, "may differ")} bitis={bit} metin="may differ in other ways too" x={94} y={652} boyut={42} agirlik={800} />
      <Baslik t={t} bas={K(2, "opposite")} metin="THE OPPOSITE" x={90} y={350} boyut={124} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "of what")} metin="of what you'd expect if this fat were" x={94} y={450} boyut={40} />
      <Baslik t={t} bas={K(2, "quietly")} metin="QUIETLY HARMING" x={90} y={590} boyut={90} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "hearts")} metin="HEARTS" x={90} y={710} boyut={90} renk={RENK.lacivert} />
    </>
  );
};

export default S16;
