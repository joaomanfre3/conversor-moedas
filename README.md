# 💱 Conversor de Moedas

Converta entre moedas com **cotação ao vivo**: dólar, euro, libra, iene e mais. Veja a taxa do dia e inverta as moedas num toque — sem cadastro.

![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Server Actions](https://img.shields.io/badge/Server_Actions-000?logo=nextdotjs&logoColor=white)

## O que faz

- **9 moedas**: Real, Dólar, Euro, Libra, Iene, Dólares canadense e australiano, Franco e Peso argentino
- **Conversão ao vivo** conforme você digita
- **Inverter** as moedas num toque
- **Taxa do dia** (1 X = Y) e horário da última atualização
- **Atualizar** as cotações quando quiser
- Lembra a **última conversão** no navegador
- 100% **responsivo**

## O diferencial técnico

As cotações são buscadas numa **Next.js Server Action** (`app/actions.ts`) na **AwesomeAPI**: o servidor pega quanto vale cada moeda em reais e o app converte qualquer par usando o **Real como pivô**. O navegador não chama a API direto, e como a API é **gratuita e sem token**, roda na Vercel sem variável de ambiente.

## Stack

Next.js 16 (App Router + Server Actions) · TypeScript · Tailwind CSS v4 · Lucide. Sem banco — só a última conversão fica no `localStorage`.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:3000`.

## Deploy

Pronto pra Vercel — importe o repositório, build padrão (`next build`), zero variáveis de ambiente.

---

Feito por [@joaomanfre3](https://github.com/joaomanfre3).
