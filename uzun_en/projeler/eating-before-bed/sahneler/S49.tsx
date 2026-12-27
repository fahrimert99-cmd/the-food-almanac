// Sahne 49
import React from "react";
import { Kamera, kameraYolu, kelimeZamani, RENK, SP, BaslikBlok, Etiket, Hap, pop } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.altin, boyut = 28,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Uyarı: solda başlık, sağ üstte durumlar, stetoskopta doktor etiketi
const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(1, "check")} capa={[1555, 655]} konum={[1560, 905]} metin="ASK YOUR DOCTOR" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "a lot")} satirlar={["A LOT OF", "PROTEIN"]} x={70} y={130} boyut={96} />
      <Cip t={t} bas={K(1, "kidney")} x={1590} y={180} metin="KIDNEY DISEASE" renk={RENK.mercan} boyut={32} />
      <Cip t={t} bas={K(1, "reflux")} x={1590} y={270} metin="REFLUX" renk={RENK.mercan} boyut={32} />
      <Cip t={t} bas={K(1, "diabetes")} x={1590} y={360} metin="DIABETES" renk={RENK.mercan} boyut={32} />
    </>
  );
};

export default S49;
