// Sahne 56 — özet: kalıbı kesilebilenler (sol) ve çöpe gidenler (sağ).
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(0, "Hard cheese")} metin="HARD CHEESE" capa={[470, 420]} konum={[470, 290]} renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "firm vegetables")} metin="FIRM VEGETABLES" capa={[230, 640]} konum={[310, 870]} renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "Bread")} metin="BREAD" capa={[1180, 460]} konum={[1130, 290]} renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "soft fruit")} metin="SOFT FRUIT" capa={[1500, 340]} konum={[1705, 240]} renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "jam")} metin="JAM" capa={[1665, 750]} konum={[1700, 870]} renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "trimmed")} metin="TRIM" x={500} y={150} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "full inch")} vurgu="1 INCH" not="margin around the mold" x={840} y={760} genislik={300} boyut={80}
        renk={RENK.yesil} bitis={K(1, "Bread") + 0.2} />
      <Baslik t={t} bas={K(1, "go in the trash")} metin="TOSS" x={1260} y={130} boyut={100} hiza="orta" renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1270, top: 860, transform: "translateX(-50%)",
        opacity: eout(ilerle(t, K(1, "soft cheese"), 0.45)) }}>
        <Hap metin="+ SOFT CHEESE · YOGURT" renk={RENK.mercan} />
      </div>
      <Ikon t={t} bas={K(0, "trimmed") + 0.2} ad="onay" x={310} y={150} />
      <Ikon t={t} bas={K(1, "trash")} ad="carpi" x={1070} y={130} zemin={RENK.mercan} />
    </>
  );
};

export default S56;
