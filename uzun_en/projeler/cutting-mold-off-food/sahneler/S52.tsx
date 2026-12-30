// Sahne 52 — doktora başvurulacak belirtiler: sağ panelde onay listesi, sonunda telefon etiketi.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCall = K(1, "call a doctor");
  const son = tCall - 0.4;
  const tIlk = K(0, "watch for");
  const oge = (ifade: string, metin: string) => ({ bas: K(0, ifade), bitis: son, metin, renk: RENK.mercan });
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        <Etiket t={t} bas={tCall} capa={[1470, 500]} konum={[1500, 250]} metin="CALL A DOCTOR" renk={RENK.mercan} boyut={40} />
      </Kamera>
      <Baslik t={t} bas={K(1, "not wait")} metin="DON'T WAIT IT OUT" x={400} y={210} boyut={68} renk={RENK.mercan} hiza="orta" />
      <Panel a={eout(ilerle(t, tIlk, 0.5)) * sol(t, son)} genislik={960} />
      <Baslik t={t} bas={tIlk} bitis={son} metin="WATCH FOR" x={1180} y={210} boyut={96} renk={RENK.lacivert} />
      <Liste t={t} x={1180} y={320} isaret="nokta" aralik={104} boyut={36} genislik={690} ogeler={[
        oge("bloody diarrhea", "Bloody diarrhea"),
        oge("diarrhea lasting", "Diarrhea over 3 days"),
        oge("fever over", "Fever over 102 degrees"),
        oge("nonstop vomiting", "Nonstop vomiting"),
        oge("dizziness", "Dizziness or very little urine"),
      ]} />
    </>
  );
};

export default S52;
