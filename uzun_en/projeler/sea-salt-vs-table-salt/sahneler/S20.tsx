// Sahne 20 — örnekler arasında fark; Peru'dan bir tuzda kurşun sınırın üstünde.
import React from "react";
import { Baslik, Etiket, IkonYol, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "one salt"), 0.55);
  const [sl, ll] = pop(t, K(1, "more lead"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1820])}>
        <Etiket t={t} bas={K(1, "varied widely")} capa={[640, 690]} konum={[360, 880]} metin="LEVELS VARIED WIDELY" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "something")} metin="SOMETHING" x={60} y={180} boyut={82} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "unwelcome")} metin="UNWELCOME" x={60} y={280} boyut={82} renk={RENK.mercan} />
      <div style={{ position: "absolute", right: 50, top: 120, width: 460, opacity: al, transform: `scale(${sc})`, transformOrigin: "100% 0",
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "18px 20px 22px", textAlign: "center",
        fontFamily: INTER, fontWeight: 800, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontSize: 28, letterSpacing: 2 }}>ONE SALT FROM PERU</div>
        {ll > 0 && <div style={{ opacity: ll, transform: `scale(${sl})` }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 14, marginTop: 10 }}>
            <IkonYol ad="uyari" boyut={60} renk={RENK.mercan} />
            <span style={{ fontSize: 46, color: RENK.mercan }}>MORE LEAD</span>
          </div>
          <div style={{ fontSize: 26, marginTop: 6 }}>than Australia's food standard allows</div>
        </div>}
      </div>
    </>
  );
};

export default S20;
