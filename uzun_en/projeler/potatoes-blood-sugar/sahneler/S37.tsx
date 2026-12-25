// Sahne 37 — FDA rakamları: orta boy tatlı ve beyaz patateste karbonhidrat ve lif.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTablo = K(0, "a medium sweet");
  const a = eout(ilerle(t, tTablo, 0.5));
  const deger = (bas: number, x: number, y: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
      fontFamily: ANTON, fontSize: 88, lineHeight: 1.1, color: renk, whiteSpace: "nowrap" }}>{metin}</div>;
  };
  const yazi = (x: number, y: number, metin: string, renk: string, boyut = 30, op = 1) => (
    <div style={{ position: "absolute", left: x, top: y, transform: "translateX(-50%)", opacity: a * op, fontFamily: INTER,
      fontWeight: 800, fontSize: boyut, letterSpacing: 2, color: renk, whiteSpace: "nowrap" }}>{metin}</div>
  );
  const tBeyaz = K(1, "white potato");
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(0, "sweet potato")} metin="SWEET" capa={[420, 240]} renk={RENK.koyuYesil} konum={[690, 85]} />
        <Etiket t={t} bas={tBeyaz} metin="WHITE" capa={[830, 300]} renk={RENK.koyuYesil} konum={[980, 100]} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "Food")} metin="U.S. Food and Drug Administration" />
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1500} y={185} boyut={100} hiza="orta" />
      <div style={{ position: "absolute", left: 1150, top: 390, width: 710, height: 520, opacity: a, background: "#FCF8EC",
        border: `3px solid ${RENK.lacivert}`, borderRadius: 26 }} />
      {yazi(1505, 410, "PER MEDIUM POTATO", RENK.gri, 24)}
      {yazi(1500, 470, "SWEET", RENK.mercan, 32)}
      {yazi(1720, 470, "WHITE", RENK.lacivert, 32, eout(ilerle(t, tBeyaz, 0.5)))}
      {yazi(1275, 590, "CARBS", RENK.lacivert)}
      {yazi(1275, 760, "FIBER", RENK.lacivert)}
      <div style={{ position: "absolute", left: 1190, top: 690, width: 630, height: 3, background: RENK.altin, opacity: a }} />
      {deger(K(0, "23 grams"), 1500, 550, "23 g", RENK.mercan)}
      {deger(K(0, "4 grams"), 1500, 720, "4 g", RENK.koyuYesil)}
      {deger(K(1, "26 grams"), 1720, 550, "26 g", RENK.lacivert)}
      {deger(K(1, "2."), 1720, 720, "2 g", RENK.lacivert)}
    </>
  );
};

export default S37;
