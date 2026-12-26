// Sahne 10 — küçük çalışmalar, sabit doz; yine de dikkate değer.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, sol, pop } from "../kutuphane";

// ortalanmış, yaylanarak gelen hap (x,y = merkez)
const H: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number; renk?: string }> = ({
  t, bas, bitis = 1e9, metin, x, y, renk = RENK.altin,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={renk} boyut={32} />
    </div>
  );
};

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "these") - 0.1, t3 = K(2, "Still") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 60, 1800])}>
        <Etiket t={t} bas={K(1, "your particular")} bitis={t3} metin="YOUR MUG?" capa={[970, 470]} konum={[850, 290]} renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "meaningful")} bitis={t2} metin="A MEANINGFUL BUMP" x={960} y={190} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <H t={t} bas={K(1, "handful")} bitis={t3} metin="A HANDFUL OF SMALL TRIALS" x={540} y={130} />
      <H t={t} bas={K(1, "set dose")} bitis={t3} metin="A SET DOSE OF CAFFEINE" x={1300} y={130} />
      {sol(t, t3) < 1 && (
        <>
          <Baslik t={t} bas={K(2, "pattern")} metin="THE PATTERN WAS CLEAR" x={960} y={130} boyut={96} hiza="orta" renk={RENK.lacivert} />
          <H t={t} bas={K(2, "high blood")} metin="HIGH BLOOD PRESSURE?" x={960} y={235} />
          <Baslik t={t} bas={K(2, "good reason")} metin="WORTH NOTICING" x={960} y={325} boyut={72} hiza="orta" renk={RENK.koyuYesil} />
        </>
      )}
    </>
  );
};

export default S10;
