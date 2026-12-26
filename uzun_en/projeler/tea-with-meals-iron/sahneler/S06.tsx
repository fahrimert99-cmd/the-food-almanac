// Sahne 6 — heme ve non-heme: kaynaklar sağ panelde iki kartta.
import React from "react";
import { Etiket, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, ANTON, INTER, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; ad: string; renk: string; ogeler: { bas: number; metin: string }[];
  not: string; notBas: number }> = ({ t, bas, y, ad, renk, ogeler, not, notBas }) => {
  const [sc, al] = pop(t, bas, 0.55);
  const a = eout(ilerle(t, notBas, 0.5));
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1300, top: y, width: 560, opacity: al, transform: `scale(${sc})`, background: "#FCF8EC",
      border: `4px solid ${renk}`, borderRadius: 26, padding: "14px 30px 22px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <div style={{ fontFamily: ANTON, fontSize: 80, lineHeight: 1.15, color: renk }}>{ad}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, minHeight: 112, alignContent: "flex-start" }}>
        {ogeler.map((o) => {
          const [s2, a2] = pop(t, o.bas, 0.45);
          return (
            <span key={o.metin} style={{ opacity: a2, transform: `scale(${s2})`, border: `3px solid ${RENK.lacivert}`, borderRadius: 999,
              padding: "6px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert }}>{o.metin}</span>
          );
        })}
      </div>
      <div style={{ opacity: a, marginTop: 10, fontFamily: INTER, fontWeight: 800, fontSize: 28, lineHeight: 1.3, color: RENK.murekkep }}>{not}</div>
    </div>
  );
};

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bitki = K(1, "Plants");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(0, "Meat")} bitis={bitki - 0.2} capa={[300, 660]} konum={[240, 900]} metin="MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "poultry")} bitis={bitki - 0.2} capa={[470, 360]} konum={[280, 190]} metin="POULTRY" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "seafood")} bitis={bitki - 0.2} capa={[700, 660]} konum={[760, 200]} metin="SEAFOOD" renk={RENK.mercan} />
        <Etiket t={t} bas={bitki} capa={[1040, 570]} konum={[900, 190]} metin="PLANTS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "eggs")} capa={[690, 510]} konum={[640, 160]} metin="EGGS" renk={RENK.yesil} />
      </Kamera>
      {/* görselin sağındaki soluk dikdörtgeni de örter */}
      <Panel a={1} taraf="sag" genislik={900} opak={0.98} />
      <Kart t={t} bas={K(0, "heme iron")} y={120} ad="HEME" renk={RENK.mercan} notBas={K(0, "takes up")}
        not="Taken up fairly well" ogeler={[
          { bas: K(0, "heme iron"), metin: "MEAT" }, { bas: K(0, "heme iron") + 0.15, metin: "POULTRY" },
          { bas: K(0, "heme iron") + 0.3, metin: "SEAFOOD" }]} />
      <Kart t={t} bas={bitki} y={530} ad="NON-HEME" renk={RENK.yesil} notBas={K(1, "far more easily")}
        not="Far more affected by the rest of the meal" ogeler={[
          { bas: bitki, metin: "PLANTS" }, { bas: K(1, "eggs"), metin: "EGGS" }, { bas: K(1, "fortified foods"), metin: "FORTIFIED FOODS" }]} />
    </>
  );
};

export default S06;
