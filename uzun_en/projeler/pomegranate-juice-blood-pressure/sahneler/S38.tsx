// Sahne 38 — %100 meyve suyundaki şeker "eklenmiş şeker" sayılmaz: toplam şekere bak.
import React from "react";
import { BaslikBlok, IkonYol, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = eout(ilerle(t, K(0, "added"), 0.5));
  const toplam = einout(ilerle(t, K(1, "total sugars"), 0.5));
  const [sc1, a1] = pop(t, K(0, "doesn't count"), 0.5);
  const [sc2, a2] = pop(t, K(1, "total sugars") + 0.2, 0.5);
  const satir = (ad: string, renk: string, sc: number, a: number, ikon: "onay" | "carpi", vurgu: number) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "26px 30px", borderRadius: 18,
      border: `4px solid ${vurgu > 0 ? RENK.yesil : "rgba(27,42,65,0.2)"}`, background: `rgba(86,138,70,${0.14 * vurgu})`,
      fontFamily: INTER, fontWeight: 800, fontSize: 40, color: RENK.lacivert }}>
      {ad}
      <span style={{ width: 62, height: 62, borderRadius: "50%", background: renk, transform: `scale(${sc})`, opacity: a,
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <IkonYol ad={ikon} boyut={38} renk="#fff" />
      </span>
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 0, 1860])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "100 percent")} metin="Sugar from 100% juice" x={1470} y={190} hiza="orta" genislik={800} boyut={44}
        agirlik={800} bitis={K(1, "So") - 0.1} />
      <BaslikBlok t={t} bas={K(1, "check")} satirlar={s.meta.baslik!.satirlar} x={1470} y={170} boyut={104} hiza="orta" />
      <div style={{ position: "absolute", left: 1140, top: 400, width: 660, opacity: kart, background: "#FCF8EC",
        border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: 28, boxShadow: "0 14px 32px rgba(48,40,34,0.18)",
        display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: RENK.altin }}>US FOOD LABEL</div>
        {satir("Total sugars", RENK.yesil, sc2, a2, "onay", toplam)}
        {satir("Added sugars", RENK.mercan, sc1, a1, "carpi", 0)}
        <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 28, color: RENK.lacivert, opacity: a1 }}>
          100% juice sugar is not counted as added
        </div>
      </div>
      <Not t={t} bas={K(1, "not just")} metin="not just added sugars" x={1470} y={875} hiza="orta" genislik={700} boyut={40} agirlik={800} />
    </>
  );
};

export default S38;
