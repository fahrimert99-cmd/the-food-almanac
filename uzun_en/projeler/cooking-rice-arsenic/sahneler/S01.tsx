// Sahne 1 — tencere solda, başlık sağdaki boş kâğıtta.
import React from "react";
import { Baslik, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSon = K(1, "white and brown");
  const cikis = c[1].bas - 0.25;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 25, 1800])}>
        <Etiket t={t} bas={K(0, "soak up")} bitis={cikis} capa={[560, 560]} konum={[1180, 720]} metin="SOAKS UP THE WATER" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "arsenic")} metin="ARSENIC" x={1440} y={250} boyut={150} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "stays in")} bitis={cikis} metin="STAYS IN." x={1440} y={400} boyut={100} hiza="orta" renk={RENK.mercan} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "University of Sheffield")} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(1, "more than half")} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1440} y={380} genislik={620} boyut={120} />
      {[{ m: "WHITE RICE", x: 1280, b: tSon }, { m: "BROWN RICE", x: 1610, b: K(1, "brown rice") }].map((h) => {
        const [sc, al] = pop(t, h.b, 0.5);
        return (
          <div key={h.m} style={{ position: "absolute", left: h.x, top: 690, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
            whiteSpace: "nowrap", background: h.m === "BROWN RICE" ? "#8A5A32" : RENK.lacivert, color: "#fff", borderRadius: 999,
            padding: "12px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2 }}>{h.m}</div>
        );
      })}
    </>
  );
};

export default S01;
