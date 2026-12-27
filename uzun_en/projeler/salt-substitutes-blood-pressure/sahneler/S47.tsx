// Sahne 47 — içindekilerde "potassium salt" adı: potasyum klorür bu adla yazılabilir.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const g = K(1, "potassium salt") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        {/* görselin sağdaki sert kenarını yumuşatan kâğıt geçişi */}
        <div style={{ position: "absolute", left: 1060, top: 0, width: 860, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 215px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "packaged food")} capa={[600, 660]} konum={[320, 880]} metin="PACKAGED FOOD" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "ingredient")} bitis={K(1, "Potassium chloride") - 0.1} metin="INGREDIENT" x={1585} y={380} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "lists")} bitis={K(1, "Potassium chloride") - 0.1} metin="LISTS" x={1585} y={492} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "Potassium chloride")} vurgu="POTASSIUM CHLORIDE" x={1585} y={200} genislik={600} boyut={54} renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "may appear")} metin="may appear as ↓" x={1585} y={325} boyut={36} hiza="orta" genislik={500} />
      <Baslik t={t} bas={g + 0.1} metin={b.satirlar[0]} x={1585} y={460} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={g + 0.25} metin={b.satirlar[1]} x={1585} y={565} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "Food and Drug")} vurgu="FDA" not="allows this name" x={1585} y={660} genislik={360} boyut={84} />
    </>
  );
};

export default S47;
