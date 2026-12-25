// Sahne 11 — Harvard kohortları: kaç kişi, kimler, tekrarlanan anketler, 30 yıl.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tKadin = K(0, "mostly women"), tAnket = K(0, "diet questionnaires"), tTekrar = K(0, "again and again");
  const haplar = [
    { bas: K(0, "health professionals"), metin: "HEALTH PROFESSIONALS", y: 420 },
    { bas: tKadin, metin: "MOSTLY WOMEN", y: 500 },
  ];
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1810])}>
        <Etiket t={t} bas={tAnket - 0.05} capa={[640, 380]} konum={[970, 270]} metin="DIET QUESTIONNAIRES" renk={RENK.altin} boyut={28} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "194,000") - 0.1} satirlar={b.satirlar} x={1540} y={180} boyut={92} hiza="orta" />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: 1540, top: h.y, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
            whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 28px",
            fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert }}>{h.metin}</div>
        );
      })}
      {/* tekrarlanan anketler: art arda onaylar */}
      {[0, 1, 2, 3, 4].map((k) => (
        <Ikon key={k} t={t} bas={tTekrar + k * 0.2} ad="onay" x={1372 + k * 84} y={625} boyut={62} />
      ))}
      <Not t={t} bas={tTekrar} metin="again and again" x={1540} y={668} hiza="orta" genislik={500} boyut={30} />
      <VurguRozet t={t} bas={K(0, "up to 30") - 0.05} vurgu="UP TO 30" not="years, in some groups" x={1540} y={735} genislik={420} boyut={92} />
      <KaynakEtiketi t={t} metin="Harvard cohorts" />
    </>
  );
};

export default S11;
