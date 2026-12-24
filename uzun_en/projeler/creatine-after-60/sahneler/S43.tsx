// Sahne 43 — tahlilden önce kreatini söyle; ilacı kendi başına bırakma.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDur = K(2, "Never stop") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1820])}>
        <Etiket t={t} bas={K(0, "creatine")} bitis={tDur} capa={[1180, 340]} konum={[1610, 300]} metin="CREATINE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "before any lab work")} bitis={tDur} metin="BEFORE LAB WORK," x={60} y={240} boyut={68} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "mention")} bitis={tDur} metin="MENTION IT" x={60} y={326} boyut={68} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "read the result correctly")} bitis={tDur} metin="So the result is read correctly" x={62} y={384} boyut={30} genislik={520} />
      <Panel a={eout(ilerle(t, tDur, 0.6))} taraf="sol" genislik={840} opak={0.93} />
      <Ikon t={t} bas={K(2, "Never stop")} ad="uyari" x={112} y={240} zemin={RENK.altin} />
      <Baslik t={t} bas={K(2, "Never stop")} metin="NEVER STOP" x={60} y={370} boyut={96} renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "prescribed medicine")} metin="A PRESCRIPTION" x={60} y={478} boyut={76} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "on your own")} metin="ON YOUR OWN" x={60} y={570} boyut={76} renk={RENK.lacivert} />
      <Not t={t} bas={K(2, "because of")} metin="not for a supplement or a lab number" x={62} y={630} boyut={30} genislik={620} />
    </>
  );
};

export default S43;
