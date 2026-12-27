// Sahne 13 — erkekler; yoğurt ve peynir farkı.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, IkonYol, INTER, kameraYolu, kelimeZamani, pop, ilerle } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAlso = K(0, "men"), tN = K(0, "45,339"), tY = K(0, "11 years"), tMen = K(1, "milk"), tNo = K(1, "no clear"),
    tUp = K(1, "up or down"), tYo = K(2, "Yogurt"), tCh = K(2, "cheese"), tFew = K(2, "fewer"), tW = K(2, "women");
  const ara = tYo - 0.3;
  const x = 320;
  const z = ilerle(t, 0, s.sure);
  const kart = (ad: string, bas: number, cy: number) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: 100, top: cy, width: 440, transform: `scale(${sc})`, opacity: al, display: "flex",
        alignItems: "center", gap: 22, background: RENK.kagitAcik, border: `4px solid ${RENK.yesil}`, borderRadius: 26, padding: "16px 26px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <span style={{ width: 64, height: 64, borderRadius: "50%", background: RENK.yesil, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ transform: "rotate(90deg)", display: "flex" }}><IkonYol ad="ok" boyut={44} renk="#fff" kalinlik={7} /></span>
        </span>
        <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 48, color: RENK.koyuYesil }}>{ad}</span>
      </div>
    );
  };
  return (
    <>
      {/* görsel sağa kaydırılır: solda yazılara yer açılır */}
      <div style={{ position: "absolute", inset: 0, background: "#F4F2E6" }} />
      <div style={{ position: "absolute", inset: 0, transform: `translate(200px, 0) scale(${0.89 + 0.025 * z})`, transformOrigin: "50% 100%",
        maskImage: "linear-gradient(to right, transparent 0%, black 14%)" }}>
        <div style={{ position: "absolute", inset: 0, maskImage: "linear-gradient(to bottom, transparent 0%, black 8%)" }}>
          <Kamera gorsel="tam/13" pencere={[0, 0, 1920]}>
            <Etiket t={t} bas={tMen} bitis={ara} capa={[1375, 690]} konum={[1580, 500]} metin="MILK" renk={RENK.altin} boyut={32} />
          </Kamera>
        </div>
      </div>
      <Baslik t={t} bas={K(0, "same team")} bitis={ara} metin="SAME TEAM" x={x} y={72} boyut={46} renk={RENK.altin} hiza="orta" />
      <Baslik t={t} bas={tAlso} bitis={ara} metin="MEN" x={x} y={210} boyut={140} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={tN} bitis={ara} metin="45,339 men" x={x} y={310} hiza="orta" genislik={520} boyut={46} agirlik={800} />
      <Not t={t} bas={tY} bitis={ara} metin="about 11 years" x={x} y={372} hiza="orta" genislik={520} boyut={36} />
      <Baslik t={t} bas={tNo} bitis={ara} metin="NO CLEAR" x={x} y={530} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tNo + 0.2} bitis={ara} metin="DIFFERENCE" x={x} y={645} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={tUp} bitis={ara} metin="up or down" x={x} y={715} hiza="orta" genislik={520} boyut={40} />
      {t >= tYo && (
        <>
          <Baslik t={t} bas={tYo} metin="ON THE OTHER HAND" x={x} y={170} boyut={52} renk={RENK.altin} hiza="orta" />
          {kart("YOGURT", tYo, 250)}
          {kart("CHEESE", tCh, 380)}
          <Baslik t={t} bas={tFew} metin="FEWER" x={x} y={590} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
          <Baslik t={t} bas={tFew + 0.2} metin="FRACTURES" x={x} y={725} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
          <Not t={t} bas={tW} metin="particularly in women" x={x} y={800} hiza="orta" genislik={560} boyut={40} agirlik={800} />
        </>
      )}
    </>
  );
};

export default S13;
