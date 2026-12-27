// Sahne 25 — test öncesi tipik Amerikan diyeti; doymuş yağ payı yaklaşık yarıya iniyor.
import React from "react";
import { CubukGrafik, Etiket, Hap, Kamera, Ortu, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYari = K(1, "All three");
  const tDiyet = K(0, "typical American diet");
  const p = eout(ilerle(t, tYari - 0.1, 0.6));
  const [sc, al] = pop(t, K(0, "Before the test") + 0.1, 0.5);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={tDiyet} bitis={tYari} capa={[500, 390]} konum={[470, 170]} metin="BURGER" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={tDiyet + 0.4} bitis={tYari} capa={[830, 370]} konum={[950, 150]} metin="FRIES" renk={RENK.mercan} boyut={30} />
      </Kamera>
      {t < tYari && (
        <div style={{ position: "absolute", left: 960, top: 915, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
          <Hap metin="BEFORE THE TEST" renk={RENK.altin} boyut={30} />
        </div>
      )}
      <VurguRozet t={t} bas={K(0, "13 percent")} bitis={tYari} vurgu="≈ 13%" not="of calories from saturated fat" x={1700} y={130}
        genislik={380} renk={RENK.mercan} />
      <Ortu a={0.93 * p} />
      {t > tYari - 0.1 && (
        <CubukGrafik t={t} bas={tYari + 0.2} x={460} y={330} w={1000} h={470} maks={19} birimEtiketi="Calories from saturated fat"
          cubuklar={[
            { etiket: "Usual diet", deger: 13, metin: "≈ 13%", renk: RENK.mercan, bas: tYari + 0.2 },
            { etiket: "All three test diets", deger: 6.5, metin: "≈ HALF", renk: RENK.yesil, bas: K(1, "roughly in half") },
          ]} />
      )}
    </>
  );
};

export default S25;
