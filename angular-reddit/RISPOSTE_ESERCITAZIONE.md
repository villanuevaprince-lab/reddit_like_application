# RISPOSTE ESERCITAZIONE

1. Quali sono le funzionalita che aggiungeremo all'AppComponent in questo progetto?
- La lista degli articoli (array).
- La form per inserire titolo e link.
- Il metodo `addArticle` per leggere i valori, creare l'articolo e pulire gli input.
- La visualizzazione degli articoli tramite un componente figlio.
- (Opzionale) ordinamento per voti.

2. Descrizione del blocco HTML con label/input del link
- Tag `label`: descrive il campo e migliora accessibilita e leggibilita.
- Attributo `for`: collega la label all'input con lo stesso `id`.
- Tag `input`: campo dove l'utente inserisce il link.
- Attributo `name`: nome del campo, utile per identificare il dato.

3. Descrizione del bottone con (click)="addArticle()"
- Tag `button`: elemento cliccabile che attiva un'azione.
- Evento `click`: si attiva quando l'utente preme il bottone.
- `addArticle()`: metodo del componente che gestisce l'inserimento.

4. Cos'e un evento?
- Un evento e un'azione o un cambiamento, per esempio un click o un input.

5. Cos'e un gestore di evento?
- E la funzione che risponde a un evento, per esempio il metodo chiamato al click.

6. Analisi del metodo
`addArticle(title: HTMLInputElement, link: HTMLInputElement): boolean { ... }`
- I parametri sono di tipo `HTMLInputElement`, cioe gli elementi input del DOM.
- Il valore si legge con `title.value` e `link.value`.
- `${title.value}` stampa la stringa contenuta nell'input.
- Non si usa `${title}` perche `title` e l'elemento DOM, non il suo testo.

7. Spiegazione del codice con #newtitle, #newlink e passaggio al metodo
- `#nomevariabile` crea una variabile di template che riferisce un elemento HTML.
- La variabile di template permette di accedere all'input dal template.
- Con `(click)="addArticle(newtitle, newlink)"` si passano gli elementi al TS.

8. Cos'e il binding?
- E il collegamento tra template e component.
- Binding input -> variabile di template: si ottiene un riferimento all'input.
- Binding azione -> evento: si collega un evento (es. click) a un metodo.
