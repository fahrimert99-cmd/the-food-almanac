// Sahne 55: az yağla pişirme -> daha çok likopen; tuza dikkat.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cikis = s.cumleler[1].bas - 0.1;
  const tAlis = K(1, "tasty habit"), tTuz = K(1, "watch the salt");
  const [sc, al] = pop(t, tTuz, 0.6);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 24, 1830])}>
        <Etiket t={t} bas={K(0, "tomatoes")} bitis={cikis} capa={[580, 560]} konum={[210, 540]} metin="TOMATOES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "little oil")} bitis={cikis} capa={[552, 702]} konum={[215, 790]} metin="A LITTLE OIL" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(0, "absorb")} kaynak={[940, 700]} hedef={[760, 180]} adet={18} tohum="s55" kavis={-60} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "more lycopene")} bitis={cikis} satirlar={["MORE", "LYCOPENE"]} x={60} y={170} boyut={88} />
      <BaslikBlok t={t} bas={tAlis} satirlar={["EVERYDAY", "KITCHEN"]} x={60} y={220} boyut={88} />
      <Not t={t} bas={tAlis + 0.4} metin="A tasty habit" x={64} y={392} boyut={36} agirlik={800} />
      <Ikon t={t} bas={tTuz} ad="uyari" x={1690} y={640} boyut={120} zemin={RENK.mercan} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1690, top: 730, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
          whiteSpace: "nowrap", background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 999,
          padding: "14px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>WATCH THE SALT</div>
      )}
    </>
  );
};

export default S55;
