// Sahne 43 — iki görüş: Consumer Reports / America's Test Kitchen
import React from "react";
import { AbsoluteFill, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Gorus: React.FC<{ t: number; bas: number; x: number; ad: string; renk: string }> = ({ t, bas, x, ad, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: 130, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
      <Hap metin={ad} renk={renk} boyut={32} />
    </div>
  );
};

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = K(1, "America's");
  return (
    <AbsoluteFill>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [30, 17, 1860], [80, 30, 1770])}>
        <Etiket t={t} bas={K(0, "throwing out")} capa={[420, 640]} konum={[420, 250]} metin="THROW IT OUT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "chips or")} bitis={b} capa={[550, 690]} konum={[700, 900]} metin="CHIPS OR SCRATCHES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "still be usable")} capa={[1460, 560]} konum={[1500, 250]} metin="MAY STILL BE USABLE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "food will stick")} capa={[1230, 720]} konum={[1230, 900]} metin="FOOD STICKS MORE" renk={RENK.altin} />
      </Kamera>
      <Gorus t={t} bas={K(0, "Consumer Reports")} x={420} ad="CONSUMER REPORTS" renk={RENK.mercan} />
      <Gorus t={t} bas={b} x={1420} ad="AMERICA'S TEST KITCHEN" renk={RENK.yesil} />
    </AbsoluteFill>
  );
};
export default S43;
