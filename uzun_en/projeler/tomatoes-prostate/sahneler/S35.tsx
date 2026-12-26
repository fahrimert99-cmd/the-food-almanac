// Sahne 35 — Cochrane 2011: yalnızca 3 küçük deneme.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Ikon, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUc = K(1, "three small"), tIki = K(1, "two had");
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [20, 20, 1840], [60, 60, 1720])}>
        <Etiket t={t} bas={K(0, "capsules")} capa={[780, 725]} konum={[930, 870]} metin="CAPSULES" renk={RENK.mercan} />
      </Kamera>
      <Panel a={1} taraf="sag" genislik={1020} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "Cochrane")} />}
      <BaslikBlok t={t} bas={tUc} satirlar={s.meta.baslik!.satirlar} x={1420} y={220} boyut={108} hiza="orta" />
      {[0, 1, 2].map((i) => {
        const [sc, al] = pop(t, tUc + 0.3 + i * 0.25, 0.5);
        const yanli = i > 0 && t >= tIki;
        return (
          <div key={i} style={{ position: "absolute", left: 1150 + i * 190, top: 450, width: 160, height: 120, opacity: al,
            transform: `scale(${sc})`, borderRadius: 20, border: `5px solid ${yanli ? RENK.mercan : RENK.lacivert}`,
            background: yanli ? "#F6DDD5" : "#FCF8EC", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: ANTON, fontSize: 40, color: yanli ? RENK.mercan : RENK.lacivert }}>TRIAL</div>
        );
      })}
      <Ikon t={t} bas={tIki} ad="uyari" x={1150 + 190 + 80} y={570} boyut={70} zemin={RENK.mercan} />
      <Ikon t={t} bas={tIki + 0.2} ad="uyari" x={1150 + 380 + 80} y={570} boyut={70} zemin={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "154")} vurgu="154" not="people in total" x={1420} y={645} genislik={360} />
      <Not t={t} bas={K(1, "high risk")} metin="2 of 3: high risk of bias" x={1420} y={880} boyut={38} agirlik={800} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S35;
