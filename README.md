# Buccioli — Umbria

Sito statico: aprire `index.html` nel browser oppure pubblicarlo su qualsiasi hosting statico (nessuna dipendenza, nessun build).

```
index.html        struttura e testi
css/style.css     stile: bianco, beige caldo, verde salvia caldo · Fraunces + Mulish
js/plates.js      tavole d'atelier SVG per modello, colore e vista (in attesa delle foto)
js/logos.js       il logo: la B a tratto continuo e il nome BUCCIOLI
js/i18n-en.js     testi in inglese (catalogo, fibre, filiera, messaggi)
en/index.html     la pagina in inglese
js/main.js        catalogo, taglie con tabella misure, guardaroba, schede delle fibre,
                  percorso della filiera, consulenza privata
```

## Fotografie

In `js/main.js`, per ogni modello, compilare `foto` con 5 immagini per colore (verticali 4:5, almeno 1600 × 2000 px), in quest'ordine:

1. indossato, figura intera o mezzo busto · 2. scollo e spalla indossati · 3. macro della trama · 4. profilo / movimento · 5. bordo, costina e caduta

```js
foto: {
  bianco: ['assets/foto/girocollo/bianco-1.jpg', '…-2.jpg', '…-3.jpg', '…-4.jpg', '…-5.jpg'],
},
```

I colori senza fotografie mostrano le tavole. A shooting completato, rimuovere la nota sotto la collezione in `index.html`.

## Guardaroba

«Aggiungi al guardaroba» salva la scelta (modello, colore e taglia) nel browser del visitatore. Dal guardaroba si prosegue verso la consulenza privata, con il modulo già compilato. Non è un carrello: non c'è pagamento online.

## Da completare prima della pubblicazione

- **Modulo di consulenza:** impostare `FORM_ENDPOINT` in `js/main.js` (per es. Formspree o un endpoint proprio). Finché è vuoto, il modulo mostra la conferma **senza inviare nulla**.
- Indirizzo email reale (oggi `atelier@buccioli.it`, segnaposto); dati societari, privacy e cookie nel footer.
- Tabelle taglie: i valori in `SIZE_CHARTS` (`js/main.js`, misure del corpo in cm: torace, vita, fianchi, manica) sono di riferimento e vanno verificati con il laboratorio.
- Passaporto NFC e sartoria su misura in 15 giorni sono stati tolti l'8 dicembre 2026; la versione precedente è nella cartella «sito Buccioli - copia 8 dic 2026» sulla Scrivania.
- Certificazioni «In programma» (OEKO-TEX, RWS, Good Cashmere Standard, audit veterinario, 100% Made in Italy) da non presentare come ottenute prima del rilascio.
- Origine delle fibre: merino e cashmere non sono di origine italiana; la seta di gelso italiana è disponibile in quantità molto limitate: verificarne la fornitura.

## Lingue

Il sito è in italiano (`index.html`) e in inglese (`en/index.html`), con il selettore IT · EN nell'intestazione. Cambiando lingua si resta nella stessa sezione.

- I testi fissi della pagina sono in `index.html` e `en/index.html`: una modifica va fatta in entrambi i file.
- I testi generati dagli script (schede dei modelli, fibre, filiera, guardaroba, conferma della consulenza) sono in italiano in `js/main.js` e in inglese in `js/i18n-en.js`.
