// Sahne 8: pürin kaynakları solda, sağda pürin → ürik asit → böbrek akışı.
import React from "react";
import { Baslik, Etiket, Hap, IkonYol, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; metin: string; y: number; renk: string }> = ({ t, bas, metin, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 1580, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={32} />
    </div>
  );
};

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPurin = K(0, "purines"), tBob = K(1, "kidneys"), tCok = K(2, "too much"), tZor = K(2, "trouble");
  const ok = (bas: number, y: number) => (
    <div style={{ position: "absolute", left: 1580, top: y, transform: "translate(-50%, -50%) rotate(90deg)", opacity: eout(ilerle(t, bas, 0.4)) }}>
      <IkonYol ad="ok" boyut={54} renk={RENK.altin} />
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "red meat")} capa={[470, 440]} konum={[420, 215]} metin="RED MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "seafood")} capa={[890, 440]} konum={[1000, 225]} metin="SOME SEAFOOD" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, tPurin - 0.2, 0.6))} genislik={720} />
      <Baslik t={t} bas={tPurin} metin="PURINES" x={1580} y={250} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "natural compounds")} metin="in your own cells and in foods" x={1580} y={325} hiza="orta" boyut={28} genislik={560} />
      {ok(tBob - 0.9, 430)}
      <Kutu t={t} bas={tBob - 0.7} metin="URIC ACID" y={525} renk={RENK.altin} />
      {ok(tBob - 0.2, 615)}
      <Kutu t={t} bas={tBob} metin="KIDNEYS CLEAR IT" y={705} renk={RENK.yesil} />
      <Kutu t={t} bas={tCok} metin="TOO MUCH MADE" y={810} renk={RENK.mercan} />
      <Kutu t={t} bas={tZor} metin="TROUBLE CLEARING" y={895} renk={RENK.mercan} />
    </>
  );
};

export default S08;
