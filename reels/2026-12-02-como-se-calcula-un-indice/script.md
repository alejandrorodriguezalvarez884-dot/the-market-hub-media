---
title: Cómo se calcula un índice: por qué Nvidia cae y el Dow sube
description: Cómo pesan sus empresas el S&P 500 (por tamaño) y el Dow Jones (por el precio de una acción), con una báscula y, después, con los pesos reales de Goldman Sachs y Nvidia y lo que cada acción le suma o le resta hoy al Dow, el miércoles 2 de diciembre de 2026.
kind: reel
voice: didactico
tags: índices, dow jones, s&p 500, nvidia, goldman sachs, amgen, aprende
sources:
  - Market Hub, el mercado de hoy (Yahoo Finance), a las 18:07 de España del 2 de diciembre de 2026 (Dow Jones +0,76 %, S&P 500 +0,01 %, Nasdaq 100 −0,61 %) (data/overview.json) | https://themarkethub.app/api/public/overview
  - Yahoo Finance, el Dow Jones y sus treinta valores, cierres del 25 de noviembre al 1 de diciembre y precio a las 18:07 de España del 2 de diciembre de 2026 (la suma de sus precios dividida por el cierre del índice da el divisor, 0,16825, los cuatro días; de ahí los pesos y los puntos de cada valor) (data/yahoo-*.json) | https://finance.yahoo.com/quote/%5EDJI/components/
  - Wikipedia, Dow Jones Industrial Average: sus treinta empresas, y el divisor, 0,16824816528350 desde el 29 de junio de 2026 (cada dólar de un valor mueve el índice 5,94 puntos) (data/wikipedia-djia.html) | https://en.wikipedia.org/wiki/Dow_Jones_Industrial_Average
  - State Street, las posiciones del fondo SPY, que copia el S&P 500, a 1 de diciembre de 2026 (Apple, 8,01 %; Nvidia, 5,92 %; Microsoft, 5,52 %; Goldman Sachs, 0,38 %) (data/ssga-spy-holdings.xlsx) | https://www.ssga.com/us/en/intermediary/library-content/products/fund-data/etfs/us/holdings-daily-us-en-spy.xlsx
---

## 01-hook
speed: 1.1

Nvidia cae hoy un tres por ciento, y el Nasdaq cien baja. El Dow Jones, en cambio, sube.

## 02-bascula
speed: 1.1

Hay dos formas de pesar las empresas de un índice: por lo que vale la empresa entera, o por lo que cuesta una acción.

## 03-tamano
speed: 1.1

El S&P quinientos pesa el tamaño: el precio por todas las acciones. Si vale el doble, pesa el doble.

## 04-precio
speed: 1.1

El Dow suma el precio de una acción de sus treinta empresas. Una de ochocientos dólares pesa diez veces la de ochenta, aunque la empresa sea menor.

## 05-divisor
speed: 1.1

La suma se divide por cero coma uno seis ocho. Cada dólar de cualquiera de las treinta mueve el Dow casi seis puntos.

## 06-pesos
speed: 1.1

Goldman Sachs pesa casi un diez por ciento del Dow; Nvidia, menos de un dos. En el S&P quinientos, al revés: Nvidia, casi un seis; Goldman, medio punto escaso.

## 07-hoy
speed: 1.1

Hoy, Nvidia le resta al Dow unos treinta puntos. Amgen sube un cuatro por ciento y le suma más de cien: casi un tercio de la subida.

## 08-repaso
speed: 1.1

Repaso: el S&P quinientos pesa el tamaño; el Dow, el precio de una acción. Por eso pueden ir por caminos distintos.

## 09-question
speed: 1.1

¿Tiene sentido hoy un índice que pesa por el precio de una acción? Te leo en comentarios.
