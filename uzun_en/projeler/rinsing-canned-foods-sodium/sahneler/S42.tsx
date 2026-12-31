// Sahne 42 — sodyumun çoğu paketli ve restoran yemeklerinden.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const tTuz = K(1, "not the salt");
  const [sc, al] = pop(t, tTuz, 0.5);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(2, "Bread")} capa={[420, 360]} konum={[300, 150]} metin="BREAD" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "cold cuts")} capa={[330, 720]} konum={[170, 900]} metin="COLD CUTS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "pizza")} capa={[1040, 780]} konum={[1140, 915]} metin="PIZZA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "canned soup")} capa={[1040, 400]} konum={[1040, 150]} metin="CANNED SOUP" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={680} />
      <BaslikBlok t={t} bas={K(0, "elsewhere") - 0.3} satirlar={b?.satirlar ?? []} x={1590} y={200} boyut={92} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "70")} vurgu={b?.vurgu ?? ""} not={b?.not} x={1590} y={380} genislik={440} boyut={140} />
      <div style={{ position: "absolute", left: 1620, top: 685, opacity: al, transform: `translateX(-50%) scale(${sc})` }}>
        <Hap metin="SALT SHAKER" renk={RENK.mercan} boyut={30} />
      </div>
      <Ikon t={t} bas={tTuz + 0.15} ad="carpi" x={1425} y={715} boyut={74} zemin={RENK.mercan} />
    </>
  );
};

export default S42;
