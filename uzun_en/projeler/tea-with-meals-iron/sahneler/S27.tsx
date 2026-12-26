// Sahne 27 — 2017 tanen derlemesi: boş takvim sayfası üzerine yazılır.
import React from "react";
import { Baslik, Etiket, IkonYol, INTER, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.25;
  const satir = (bas: number, y: number, kim: string, sonuc: string, renk: string, ikon: "onay" | "uyari") => {
    const p = eout(ilerle(t, bas, 0.5)), a = p * sol(t, son);
    return (
      <div style={{ position: "absolute", left: 590, top: y, width: 680, opacity: a, transform: `translateX(${(1 - p) * -30}px)`,
        display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ width: 70, height: 70, flex: "none", borderRadius: "50%", background: renk, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad={ikon} boyut={44} renk="#fff" />
        </div>
        <div style={{ fontFamily: INTER, color: RENK.lacivert }}>
          <div style={{ fontWeight: 800, fontSize: 28, letterSpacing: 2, color: renk }}>{kim}</div>
          <div style={{ fontWeight: 800, fontSize: 38 }}>{sonuc}</div>
        </div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1810])}>
        <Baslik t={t} bas={K(0, "tannins")} bitis={son} metin="SIMILAR PUZZLE" x={930} y={270} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
        {satir(K(1, "Single meals"), 350, "SINGLE MEALS", "less absorption", RENK.mercan, "uyari")}
        {satir(K(1, "longer studies"), 480, "LONGER STUDIES", "generally no status change", RENK.yesil, "onay")}
        <Baslik t={t} bas={K(2, "may adapt")} metin="BODY MAY ADAPT?" x={930} y={340} boyut={80} hiza="orta" renk={RENK.lacivert} />
        <Baslik t={t} bas={K(2, "not proven")} metin="NOT PROVEN" x={930} y={470} boyut={96} hiza="orta" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "tannins")} capa={[660, 800]} konum={[260, 760]} metin="TANNINS" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2017")} />}
    </>
  );
};

export default S27;
