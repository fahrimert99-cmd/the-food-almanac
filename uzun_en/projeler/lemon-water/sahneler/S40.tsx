// Sahne 40 — ikinci bedel: reflü.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Liste, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTetik = K(1, "can trigger");
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "heartburn")} capa={[370, 190]} konum={[660, 190]} metin="FOOD PIPE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "heartburn") + 0.4} capa={[640, 760]} konum={[680, 350]} metin="STOMACH" renk={RENK.altin} />
        <Parcaciklar t={t} bas={tTetik} kaynak={[390, 420]} hedef={[310, 100]} adet={32} aralik={0.09} yayilma={30}
          hedefYayilma={30} kavis={0} renk={RENK.mercan} boyut={7} tohum="s40" />
      </Kamera>
      {/* kaynak sağ sütunda: üstte yemek borusunu kapatmasın */}
      <div style={{ position: "absolute", left: 1164, top: 0, width: 1920 }}>
        <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "institute")} y={820} />
      </div>
      <Baslik t={t} bas={K(0, "heartburn")} metin="REFLUX" x={1220} y={300} boyut={150} renk={RENK.lacivert} />
      <Liste t={t} x={1224} y={440} aralik={96} boyut={42} genislik={600} isaret="nokta" ogeler={[
        { bas: K(1, "acidic foods"), metin: "Acidic foods", renk: RENK.altin },
        { bas: K(1, "citrus"), metin: "Including citrus", renk: RENK.altin },
      ]} />
      <Not t={t} bas={tTetik} metin={s.meta.baslik!.not!} x={1224} y={670} boyut={38} genislik={560} renk={RENK.koyuYesil} agirlik={800} />
    </>
  );
};

export default S40;
