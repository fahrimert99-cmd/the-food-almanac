// Sahne 2 — terazi: derlemeler düşüş gösteriyor; asıl mesele neyin sayıldığı.
import React from "react";
import { Baslik, Etiket, Hap, IkonYol, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

/** Yaylanarak beliren hap; x,y = merkez. */
const Pop: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string; boyut?: number }> = ({
  t, bas, metin, x, y, renk, boyut = 34,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDrop = K(0, "drop");
  const p = eout(ilerle(t, tDrop, 0.6));
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [15, 10, 1860])}>
        <Etiket t={t} bas={K(1, "what they")} capa={[250, 520]} konum={[230, 150]} metin="WATERMELON" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "counted")} capa={[890, 690]} konum={[880, 860]} metin="SUPPLEMENTS" renk={RENK.altin} />
      </Kamera>
      <Panel a={1} taraf="sag" genislik={960} opak={1} />
      <Pop t={t} bas={K(0, "pooled trials")} metin="POOLED TRIALS" x={1450} y={180} renk={RENK.altin} />
      <Pop t={t} bas={K(0, "older adults")} metin="OLDER ADULTS" x={1450} y={270} renk={RENK.yesil} />
      {/* aşağı ok: düşüş */}
      <div style={{ position: "absolute", left: 1450, top: 330, opacity: p, transform: `translate(-50%, ${(p - 1) * 60}px) rotate(90deg)` }}>
        <IkonYol ad="ok" boyut={190} renk={RENK.koyuYesil} kalinlik={5} />
      </div>
      <Baslik t={t} bas={tDrop} metin="A DROP" x={1450} y={580} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "The catch")} metin={s.meta.baslik!.satirlar[0]} x={1450} y={760} boyut={130} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S02;
