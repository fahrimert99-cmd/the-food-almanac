// Sahne 22 — kahve: yemekten 1 saat önce / 1 saat sonra. Sağdaki boş kâğıtta iki kart.
import React from "react";
import { AdimAkisi, Baslik, BaslikBlok, Etiket, IkonYol, INTER, Kamera, RENK, SP, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; sonuc: number; y: number; ust: string; alt: string; ad: "onay" | "carpi"; renk: string }> = ({
  t, bas, sonuc, y, ust, alt, ad, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const [s2, a2] = pop(t, sonuc, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1310, top: y, width: 540, height: 170, opacity: al, transform: `scale(${sc})`,
      background: "#FCF8EC", border: `4px solid ${a2 > 0 ? renk : RENK.lacivert}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ position: "absolute", left: 30, top: 26, fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>{ust}</div>
      <div style={{ position: "absolute", left: 30, top: 92, display: "flex", alignItems: "center", gap: 14, opacity: a2,
        transform: `scale(${s2})`, transformOrigin: "0 50%" }}>
        <div style={{ width: 50, height: 50, borderRadius: "50%", background: renk, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad={ad} boyut={32} renk="#fff" />
        </div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: renk, whiteSpace: "nowrap" }}>{alt}</div>
      </div>
    </div>
  );
};

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1820])}>
        <Etiket t={t} bas={K(0, "Coffee")} capa={[190, 560]} konum={[250, 180]} metin="COFFEE" renk={RENK.altin} />
        {/* görseldeki kâğıt tonu basamağı yumuşatılır */}
        <div style={{ position: "absolute", left: 1220, top: 0, width: 700, height: 1080, background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 90px)` }} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "own twist")} satirlar={[b.satirlar[0]]} x={1310} y={180} boyut={96} />
      <Baslik t={t} bas={K(1, "did not lower")} metin={b.satirlar[1]} x={1310} y={290} boyut={96} renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={1450} y={390} boyut={28} numarali={false} adimlar={[{ bas: K(1, "1983"), metin: "1983 STUDY", renk: RENK.altin }]} />
      <Kart t={t} bas={K(1, "one hour before")} sonuc={K(1, "did not lower")} y={450} ust="1 HOUR BEFORE" alt="DID NOT LOWER IRON" ad="onay" renk={RENK.yesil} />
      <Kart t={t} bas={K(2, "one hour after")} sonuc={K(2, "blocked")} y={650} ust="1 HOUR AFTER" alt="BLOCKED LIKE WITH MEAL" ad="carpi" renk={RENK.mercan} />
    </>
  );
};

export default S22;
