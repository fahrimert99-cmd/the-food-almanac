// Yan etkiler: biraz daha sık, fark sınırda.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, kagit, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani , pop, sol } from "../kutuphane";

// Sahte yazıları (kavanoz etiketi, defter karalaması) kâğıtla örter
const Yama: React.FC<{ x: number; y: number; w: number; h: number; renk: string }> = ({ x, y, w, h, renk }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: "40%",
    background: `radial-gradient(ellipse, ${renk} 60%, transparent 100%)` }} />
);

// Kelimeyle gelen hap (x,y = merkez)
const SHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Yama x={1430} y={803} w={96} h={36} renk="#E9E5DA" />
        <Yama x={1275} y={912} w={190} h={60} renk={kagit(1)} />
        <Etiket t={t} bas={K(1, "watching")} capa={[1180, 915]} konum={[850, 915]} metin="NOTE HOW YOU FEEL" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.5))} taraf="sol" genislik={700} />
      <BaslikBlok t={t} bas={K(0, "Side effects")} satirlar={["SIDE", "EFFECTS"]} x={60} y={240} boyut={110} />
      <Not t={t} bas={K(0, "somewhat more common")} metin="Somewhat more common with collagen" x={64} y={460} genislik={470} boyut={40} agirlik={800} />
      <SHap t={t} bas={K(0, "borderline")} x={270} y={660} metin="BORDERLINE" renk={RENK.altin} />
      <SHap t={t} bas={K(0, "could be chance")} x={270} y={760} metin="COULD BE CHANCE" renk={RENK.altin} />
    </>
  );
};

export default S35;
