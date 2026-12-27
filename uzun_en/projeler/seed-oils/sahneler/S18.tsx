// Sahne 18 — LDL ve iki yağ türü: solda damar, tereyağı ve şişe; sağda iki kart.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, Not, Panel, RENK, SP, Etiket, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; renk: string; ust: string; alt: string; ek?: string; ekBas?: number }> = ({
  t, bas, y, renk, ust, alt, ek, ekBas = 0,
}) => {
  const [sc, al] = pop(t, bas, 0.55);
  const [se, ae] = pop(t, ekBas, 0.5);
  return (
    <div style={{ position: "absolute", left: 1080, top: y, width: 760, height: 172, boxSizing: "border-box", transform: `scale(${sc})`, opacity: al,
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 26, padding: "22px 36px", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: ANTON, fontSize: 58, lineHeight: 1.3, color: renk, whiteSpace: "nowrap" }}>{alt}</div>
      {ek && <div style={{ position: "absolute", right: 30, top: 18, transform: `scale(${se})`, opacity: ae, background: renk, color: "#fff",
        borderRadius: 999, padding: "6px 22px", fontFamily: INTER, fontWeight: 800, fontSize: 28 }}>{ek}</div>}
    </div>
  );
};

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1830])} />
      <Panel a={1} taraf="sag" genislik={1040} opak={0.94} />
      <Baslik t={t} bas={0.05} metin="LDL" x={1090} y={200} boyut={160} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "cholesterol")} metin="CHOLESTEROL" x={1090} y={350} boyut={104} renk={RENK.lacivert} />
      <Etiket t={t} bas={K(0, "build up")} bitis={c[1].bas - 0.1} capa={[428, 602]} konum={[1330, 602]} metin="BUILDUP IN ARTERY WALLS" renk={RENK.mercan} />
      <Not t={t} bas={K(0, "often called")} metin="often called “bad cholesterol”" x={1094} y={430} boyut={38} />
      <Kart t={t} bas={K(1, "Butter")} y={540} renk={RENK.mercan} ust="BUTTER & LARD" alt="SATURATED FAT" ek="↑ LDL" ekBas={K(1, "raises")} />
      <Kart t={t} bas={K(2, "Most")} y={744} renk={RENK.yesil} ust="MOST PLANT OILS" alt="UNSATURATED FAT" />
    </>
  );
};

export default S18;
