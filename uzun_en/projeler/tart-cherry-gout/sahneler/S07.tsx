// Sahne 7 — ataklar gece başlar; sık tekrarlar.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTekrar = K(2, "come back");
  const [sc, al] = pop(t, K(1, "knee"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(1, "big toe")} capa={[680, 735]} konum={[390, 560]} metin="BIG TOE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "ankle")} capa={[1420, 540]} konum={[1070, 440]} metin="ANKLE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "night")} bitis={tTekrar - 0.25} metin="OFTEN AT NIGHT" x={300} y={190} boyut={76} renk="#FFF8E8" />
      {/* diz görselde yok: çizgisiz hap */}
      <div style={{ position: "absolute", left: 1600, top: 190, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, 1e9),
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap" }}>KNEE, TOO</div>
      <Baslik t={t} bas={tTekrar} metin="THEY OFTEN" x={300} y={170} boyut={72} renk="#FFF8E8" />
      <Baslik t={t} bas={tTekrar + 0.15} metin="COME BACK" x={300} y={255} boyut={72} renk="#FFF8E8" />
      <VurguRozet t={t} bas={K(2, "six")} vurgu="6–12 MONTHS" not="many have another attack" x={480} y={320} boyut={76} genislik={470} />
    </>
  );
};

export default S07;
