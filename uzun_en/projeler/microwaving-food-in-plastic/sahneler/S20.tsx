// Sahne 20 — yağlı yemek kimyasalı daha çok alabilir; ısıtmadan önce başka kaba.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [10, 6, 1900], [50, 40, 1800])}>
        {/* sağ yarıdaki ton farkı: sol kâğıt rengiyle kapat */}
        <div style={{ position: "absolute", left: 1190, top: 0, width: 730, height: 1080,
          background: "linear-gradient(to right, rgba(248,244,235,0) 0px, rgb(248,244,235) 50px)" }} />
        <Parcaciklar t={t} bas={K(0, "take up")} kaynak={[260, 560]} hedef={[700, 640]} adet={22} aralik={0.11} kavis={-90} renk={RENK.mercan} tohum="s20a" />
        <Parcaciklar t={t} bas={K(0, "take up") + 0.2} kaynak={[1040, 560]} hedef={[700, 640]} adet={22} aralik={0.11} kavis={-90} renk={RENK.mercan} tohum="s20b" />
        <Etiket t={t} bas={K(0, "meat")} capa={[520, 680]} konum={[200, 910]} metin="MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "cheese")} capa={[780, 530]} konum={[900, 250]} metin="CHEESE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "may take")} satirlar={s.meta.baslik?.satirlar ?? []} x={1840} y={270} boyut={100} hiza="sag" />
      <Not t={t} bas={K(0, "these chemicals")} metin="of these chemicals" x={1840} y={460} boyut={38} hiza="sag" />
      <Not t={t} bas={K(1, "greasy leftover")} metin="GREASY LEFTOVER?" x={1530} y={620} boyut={38} hiza="orta" genislik={600} agirlik={800} />
      <AdimAkisi t={t} x={1530} y={730} boyut={28} numarali={false} adimlar={[
        { bas: K(1, "different dish"), metin: "DIFFERENT DISH", renk: RENK.yesil },
        { bas: K(1, "reheating"), metin: "THEN REHEAT", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S20;
