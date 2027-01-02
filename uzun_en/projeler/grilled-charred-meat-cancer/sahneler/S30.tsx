// Sahne 30 — yıllar içindeki miktar, ızgara izlerinden daha önemli olabilir; sırada mutfak adımları.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Zamanlı hap etiketi (x, y = merkez).
const ZHap: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string; boyut: number }> = ({
  t, bas, x, y, metin, renk, boyut,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, background: RENK.kagitAcik,
      border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800, fontSize: boyut,
      letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tNekadar = K(0, "how much"), tEt = K(0, "processed and red"), tYil = K(0, "over the years"), tOnem = K(0, "may well matter"),
    tIz = K(0, "grill marks"), tSirada = K(1, "Coming up"), tMutfak = K(1, "kitchen steps"), tKimya = K(1, "chemistry");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={tIz} bitis={tSirada - 0.1} capa={[1060, 500]} konum={[1640, 470]} metin="GRILL MARKS" renk={RENK.lacivert} boyut={30} />
      </Kamera>
      <Baslik t={t} bas={tNekadar} metin="HOW MUCH" x={60} y={300} boyut={92} renk={RENK.lacivert} />
      <Not t={t} bas={tEt} metin="processed and red meat" x={62} y={370} boyut={32} />
      <Baslik t={t} bas={tYil} metin="OVER THE" x={60} y={500} boyut={84} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tYil + 0.18} metin="YEARS" x={60} y={600} boyut={84} renk={RENK.koyuYesil} />
      <ZHap t={t} bas={tOnem} x={250} y={740} metin="MAY MATTER MORE" renk={RENK.altin} boyut={30} />
      <Baslik t={t} bas={tSirada} metin="COMING UP" x={1665} y={330} boyut={66} renk={RENK.altin} hiza="orta" />
      <Baslik t={t} bas={tMutfak} metin="KITCHEN" x={1665} y={460} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tMutfak + 0.18} metin="STEPS" x={1665} y={565} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      <ZHap t={t} bas={tKimya} x={1680} y={680} metin="CHANGE THE CHEMISTRY" renk={RENK.yesil} boyut={22} />
    </>
  );
};

export default S30;
