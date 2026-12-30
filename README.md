# Goal 2027

Web app gratuita per seguire abitudini, studio e scadenze del 2027. Funziona su iPhone e computer, anche senza connessione. Non serve un account e i dati restano sul tuo dispositivo.

**[Apri Goal 2027](https://leleroccia.github.io/goal-2027/)**

## Installarla su iPhone

1. Apri il link in **Safari**.
2. Tocca **Condividi**, poi **Aggiungi alla schermata Home**.
3. Da qui in poi aprila sempre dall'icona: quello che segni in Safari non passa all'app installata.

## Come si usa

- **Tocca un cerchio** per segnare. Al massimo del giorno, un altro tocco lo svuota.
- **Tienilo premuto** per la versione minima (sul computer, tasto destro).
- **Tocca il nome** per calendario, serie, pausa, giorno non previsto e modifica.
- **+** aggiunge un'abitudine o una scadenza.
- La serie si interrompe solo dopo **due salti di fila**. Il giorno cambia alle 3 di notte.
- In **Revisione** trovi le 5 domande della domenica, con i numeri della settimana.

## Backup e altri dispositivi

I dati non passano da soli da un dispositivo all'altro. Per portarli:

1. **Impostazioni → Esporta backup** e salva il file, per esempio su iCloud Drive.
2. Sull'altro dispositivo **Impostazioni → Importa backup → Unisci**.

Unendo, di ogni voce resta la modifica più recente. L'app salva anche una copia automatica al giorno, ma solo sul dispositivo: se la elimini, recuperi i dati solo da un backup esportato.

## Per chi vuole modificarla

Pagina statica, senza librerie e senza niente da compilare.

| File | Cosa fa |
|---|---|
| `core.js` | Date, serie, pause, controllo e unione dei backup |
| `app.js`, `style.css`, `index.html` | Interfaccia |
| `sw.js` | Uso offline e aggiornamenti: a ogni modifica cambia `VERSION` qui e `APP_VERSION` in `app.js` |

Prove: `node --test`.
