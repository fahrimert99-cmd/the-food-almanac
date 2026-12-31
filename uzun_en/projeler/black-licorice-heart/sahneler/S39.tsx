import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Liste, VurguRozet, SP, kameraYolu, kelimeZamani, pop, sol, RENK } from "../kutuphane";

// Merkezden konumlanan, zamanlı hap
const H: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number }> = ({ t, bas, bitis = 1e9, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={RENK.altin} />
    </div>
  );
};

// Çayı bıraktıktan iki hafta sonra üçü de düzeldi; yalnızca tek vaka.
const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        {/* sağdaki dikiş izini yumuşat */}
        <div style={{ position: "absolute", left: 900, top: 0, width: 1020, height: 1080,
          background: "linear-gradient(to right, rgba(246,245,238,0) 0px, rgba(246,245,238,1) 298px, rgba(246,245,240,1) 100%)" }} />
        <Etiket t={t} bas={K(0, "stopping the tea")} capa={[560, 420]} konum={[500, 190]} renk={RENK.altin} metin="STOPPED THE TEA" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Within")} satirlar={b.satirlar} x={1500} y={150} boyut={90} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "two weeks")} vurgu={b.vurgu!} x={1500} y={225} genislik={460} />
      <Liste t={t} x={1210} y={470} aralik={96} boyut={38} genislik={660} isaret="onay" ogeler={[
        { bas: K(0, "symptoms"), metin: "SYMPTOMS RESOLVED" },
        { bas: K(0, "high blood"), metin: "HIGH BLOOD PRESSURE" },
        { bas: K(0, "low potassium"), metin: "LOW POTASSIUM" },
      ]} />
      <H t={t} bas={K(1, "just one case")} metin="JUST ONE CASE" x={1500} y={810} />
      <H t={t} bas={K(1, "reminder")} metin="A HELPFUL REMINDER" x={1500} y={890} />
    </>
  );
};
export default S39;
