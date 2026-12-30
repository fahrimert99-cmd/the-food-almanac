// Sahne 31 — kendi günün: kahvaltı az, akşam çok → sabaha süzme peynir. Alttaki sahte imza yamayla örtülür.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Panel, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani,
  sol } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKah = K(1, "breakfast"), tAk = K(1, "dinner"), tCup = K(1, "a cup"), tSab = K(1, "morning"), tYat = K(2, "bedtime");
  const aP = eout(ilerle(t, tKah - 0.3, 0.6)) * sol(t, tCup - 0.3);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1800])}>
        {/* sahte imza */}
        <div style={{ position: "absolute", left: 780, top: 970, width: 390, height: 130,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 68%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={tCup} capa={[640, 720]} konum={[330, 800]} metin="COTTAGE CHEESE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "your own day")} bitis={tKah - 0.3} metin="YOUR OWN DAY" x={960} y={200} boyut={110} renk={RENK.lacivert} hiza="orta" />
      {/* başlıklar için üstte kâğıt zemin */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 390, opacity: Math.max(
        eout(ilerle(t, K(0, "your own day") - 0.2, 0.4)) * sol(t, tKah - 0.3), eout(ilerle(t, tSab - 0.3, 0.5))),
        background: `linear-gradient(to bottom, ${kagit(0.97)} 0%, ${kagit(0.95)} 68%, ${kagit(0)} 100%)` }} />
      {/* tipik gün: sağ panelde öğünler */}
      <Panel a={aP} genislik={780} />
      <div style={{ opacity: sol(t, tCup - 0.3) }}>
        <Baslik t={t} bas={tKah} metin="BREAKFAST" x={1520} y={270} boyut={76} renk={RENK.lacivert} hiza="orta" />
        <Baslik t={t} bas={K(1, "toast")} metin="mostly toast or cereal" x={1520} y={350} boyut={38} renk={RENK.mercan} hiza="orta" font="inter" />
        <Baslik t={t} bas={K(1, "protein")} metin="DINNER" x={1520} y={540} boyut={76} renk={RENK.lacivert} hiza="orta" />
        <Baslik t={t} bas={tAk - 0.2} metin="most of your protein" x={1520} y={620} boyut={38} renk={RENK.koyuYesil} hiza="orta" font="inter" />
      </div>
      <Baslik t={t} bas={K(1, "even things out") - 0.2} bitis={tYat - 0.3} metin="EVEN THINGS OUT" x={960} y={110} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ opacity: sol(t, tYat - 0.3) }}>
        {t > tCup - 0.1 && (
          <AdimAkisi t={t} x={960} y={220} numarali={false} adimlar={[
            { bas: tSab, metin: "MORNING CUP", renk: RENK.altin },
            { bas: K(1, "even"), metin: "MORE EVEN PROTEIN", renk: RENK.yesil },
          ]} />
        )}
      </div>
      <Baslik t={t} bas={tYat} metin="BEDTIME" x={960} y={110} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "only one")} metin="IS ONLY ONE OPTION" x={960} y={225} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S31;
