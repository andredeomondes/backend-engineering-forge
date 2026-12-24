import assert from "node:assert/strict";
import test from "node:test";
import "../../_apoio/tela.js";
import { useRef, useState } from "react";

import { verificar } from "./exercicio.tsx";

const versao = (defeito = "") => function CloseButton({ ticketId, onClose }: any) {
  const [fase, setFase] = useState("inicio");
  const [erro, setErro] = useState("");
  const enviando = useRef(false);
  const fechar = async () => {
    if (enviando.current && defeito !== "duplo") return;
    enviando.current = true;
    try { await onClose(ticketId); setFase("fim"); } catch (e: any) { if (defeito !== "silencio") setErro(e.message); } finally { enviando.current = false; }
  };
  if (fase === "fim") return <p>Fechado</p>;
  if (fase === "inicio") return <button onClick={() => (defeito === "direto" ? void fechar() : setFase("confirma"))}>Fechar chamado</button>;
  return <div><button onClick={() => void fechar()}>Confirmar</button><button onClick={() => (defeito === "cancela" ? void fechar() : setFase("inicio"))}>Cancelar</button>{erro && <p role="alert">{erro}</p>}</div>;
};

for (const [defeito, nome] of [["direto", "fecha sem confirmar"], ["cancela", "fecha ao cancelar"], ["duplo", "fecha duas vezes"], ["silencio", "esconde o erro"]])
  test(`seu teste percebe a versão que ${nome}`, async () => {
    await verificar(versao());
    await assert.rejects(async () => verificar(versao(defeito)), "o defeito passou despercebido");
  });
