import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Sahne 48: böbrek hastalığı ya da diyet planı varsa önce sor
const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [50, 40, 1820], [110, 90, 1700])}>
        <Etiket t={t} bas={K(0, "grains")} capa={[1330, 540]} konum={[1650, 470]} metin="YOUR GRAINS" renk={RENK.altin} />
      </Kamera>
      {/* iki ayrı durum: aralarında ok yok */}
      <AdimAkisi t={t} x={730} y={116} boyut={32} numarali={false} adimlar={[{ bas: K(0, "kidney"), metin: "KIDNEY DISEASE", renk: RENK.mercan }]} />
      <AdimAkisi t={t} x={1190} y={116} boyut={32} numarali={false} adimlar={[{ bas: K(0, "diet plan"), metin: "DOCTOR’S DIET PLAN", renk: RENK.mercan }]} />
      <Baslik t={t} bas={K(0, "ask your")} metin="ASK FIRST" x={960} y={232} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "pharmacist")} metin="your doctor or pharmacist, before changing grains" x={960} y={306} hiza="orta"
        genislik={1200} boyut={36} agirlik={800} />
    </>
  );
};

export default S48;
