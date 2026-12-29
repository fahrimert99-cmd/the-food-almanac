// Sahne 46: dördüncü adım, diz ve kalça. Yürüyen çift ortada; yanlarda kılavuz maddeleri. Sağ alttaki imza yamayla örtülü.
import React from "react";
import { AbsoluteFill, Etiket, INTER, ANTON, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; ust: string; alt: string; renk: string }> = ({
  t, bas, bitis = 1e9, x, y, ust, alt, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.55);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 440, transform: `scale(${sc})`, opacity: a, background: "#FCF8EC",
      border: `4px solid ${renk}`, borderRadius: 26, padding: "14px 20px 20px", textAlign: "center", boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>
      <div style={{ fontFamily: ANTON, fontSize: 68, lineHeight: 1.15, color: renk }}>{ust}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{alt}</div>
    </div>
  );
};

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tArt = K(1, "arthritic knees"), tHip = K(1, "hips"), tStr = K(1, "strongly"), tEx = K(1, "exercise"), tWl = K(1, "weight loss");
  const t5 = K(2, "5 percent"), tPain = K(2, "ease pain");
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1760])}>
        <div style={{ position: "absolute", left: 1736, top: 993, width: 48, height: 32, borderRadius: 14, background: "#efeee7", boxShadow: "0 0 6px 3px #efeee7" }} />
        <Etiket t={t} bas={tArt} bitis={tStr - 0.2} capa={[855, 800]} konum={[560, 800]} metin="KNEES" renk={RENK.mercan} />
        <Etiket t={t} bas={tHip} bitis={tStr - 0.2} capa={[1090, 630]} konum={[1390, 630]} metin="HIPS" renk={RENK.mercan} />
      </Kamera>
      {t >= 0 && <KaynakEtiketi t={t} bas={K(1, "major")} metin={s.meta.etiket ?? ""} />}
      <Kart t={t} bas={tEx} bitis={t5 - 0.2} x={130} y={380} ust="EXERCISE" alt="strongly recommended" renk={RENK.koyuYesil} />
      <Kart t={t} bas={tWl} bitis={t5 - 0.2} x={1350} y={380} ust="WEIGHT LOSS" alt="if you carry extra weight" renk={RENK.altin} />
      <VurguRozet t={t} bas={t5} vurgu="5%" not="of body weight" x={350} y={360} renk={RENK.koyuYesil} boyut={130} genislik={420} />
      <Kart t={t} bas={tPain} x={1350} y={400} ust="LESS PAIN" alt="even a small loss can ease it" renk={RENK.altin} />
    </AbsoluteFill>
  );
};

export default S46;
