// Sahne 51 — ilaç kesmeden / takviye eklemeden önce danışın.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tB = K(1, "Bring");
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1830])}>
        {/* stetoskobun havada duran fazla topuzu */}
        <div style={{ position: "absolute", left: 262, top: 131, width: 74, height: 74, borderRadius: "50%",
          background: "radial-gradient(closest-side, #faf7ee 68%, rgba(250,247,238,0) 100%)" }} />
        <Etiket t={t} bas={K(1, "bottle")} capa={[960, 620]} konum={[1440, 800]} metin="YOUR BOTTLE" renk={RENK.altin} boyut={34} />
      </Kamera>
      <Liste t={t} x={1150} y={330} aralik={110} boyut={38} isaret="carpi" genislik={720} ogeler={[
        { bas: K(0, "add a supplement"), metin: "Don't add on your own", renk: RENK.mercan, bitis: tB - 0.45 },
        { bas: K(0, "stop any medicine"), metin: "Don't stop a medicine", renk: RENK.mercan, bitis: tB - 0.45 },
      ]} />
      <Liste t={t} x={1150} y={570} boyut={38} isaret="onay" genislik={720} ogeler={[
        { bas: K(0, "talking"), metin: "Ask a doctor or pharmacist", bitis: tB - 0.45 },
      ]} />
      <BaslikBlok t={t} bas={tB} satirlar={b.satirlar} x={1470} y={340} boyut={150} hiza="orta" />
    </>
  );
};

export default S51;
