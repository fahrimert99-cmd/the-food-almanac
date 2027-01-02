// Sahne 45 — ilacı bırakma; karpuz tedavinin yerini tutmaz; yüksek ölçümde doktora.
import React from "react";
import { Baslik, Etiket, Kamera, Not, Panel, RENK, SP, kagit, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const X = 1625;

// küçültülmüş görselin kenarlarını kâğıda eritir
const Kenar: React.FC<{ ust?: boolean }> = ({ ust }) => (
  <div style={{ position: "absolute", left: 0, width: 1920, height: 90, top: ust ? -2 : 992,
    background: `linear-gradient(to ${ust ? "bottom" : "top"}, ${kagit(1)} 15%, ${kagit(0)} 100%)` }} />
);

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const c1 = c[1].bas - 0.35, c2 = c[2].bas - 0.35;
  const bas = (ifade: string, n: number, metin: string, y: number, renk: string, bitis?: number) => (
    <Baslik t={t} bas={K(n, ifade)} bitis={bitis} metin={metin} x={X} y={y} boyut={76} renk={renk} hiza="orta" />
  );
  return (
    <>
      <Kamera gorsel="tam/45" sinirla={false} pencere={kameraYolu(t, s.sure, [40, -200, 2600], [60, -175, 2520])}>
        <Kenar ust />
        <Kenar />
        {(["left", "right"] as const).map((y) => (
          <div key={y} style={{ position: "absolute", top: 0, height: 1080, width: 130, [y]: -2,
            background: `linear-gradient(to ${y === "left" ? "right" : "left"}, ${kagit(1)} 10%, ${kagit(0)} 100%)` }} />
        ))}
        <Etiket t={t} bas={K(1, "watermelon")} capa={[1390, 790]} konum={[1180, 985]} metin="WATERMELON" renk={RENK.mercan} boyut={36} />
      </Kamera>
      <Panel a={1} genislik={700} />
      {bas("don't stop", 0, "DON'T STOP", 300, RENK.mercan, c1)}
      {bas("change", 0, "OR CHANGE", 390, RENK.mercan, c1)}
      {bas("prescribed medicine", 0, "A PRESCRIPTION", 480, RENK.lacivert, c1)}
      <div style={{ opacity: sol(t, c1) }}>
        <Not t={t} bas={K(0, "because of")} metin="for a fruit or a capsule" genislik={500} x={X} y={545} boyut={32} hiza="orta" />
      </div>
      {bas("Nothing", 1, "NOT A", 340, RENK.lacivert, c2)}
      {bas("replace", 1, "REPLACEMENT", 430, RENK.mercan, c2)}
      {bas("treatment", 1, "FOR TREATMENT", 520, RENK.lacivert, c2)}
      {bas("readings", 2, "HIGH READINGS?", 340, RENK.mercan)}
      {bas("conversation", 2, "TALK WITH", 500, RENK.lacivert)}
      {bas("doctor", 2, "YOUR DOCTOR", 590, RENK.koyuYesil)}
      <Not t={t} bas={K(2, "not something")} metin="not the fruit stand" genislik={500} x={X} y={670} boyut={34} hiza="orta" />
    </>
  );
};

export default S45;
