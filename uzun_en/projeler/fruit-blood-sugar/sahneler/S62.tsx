// Sahne 62 — kapanış özeti: pencere kenarındaki meyve kâsesi.
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S62: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "keep your doctor"), 0.55);
  return (
    <>
      {/* pencere görselin çerçeve çizgisini dışarıda bırakır */}
      <Kamera gorsel="tam/62" pencere={kameraYolu(t, s.sure, [120, 70, 1690], [170, 90, 1620])}>
        <Etiket t={t} bas={K(0, "your fruit")} capa={[720, 400]} konum={[440, 210]} metin="ENJOY YOUR FRUIT" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "mostly whole")} capa={[1130, 215]} konum={[1570, 290]} metin="MOSTLY WHOLE" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(0, "servings you can see")} capa={[1260, 670]} konum={[1540, 680]} metin="VISIBLE SERVINGS" renk={RENK.altin} boyut={32} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 895, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="ON MEDICINE? KEEP YOUR DOCTOR IN THE LOOP" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S62;
