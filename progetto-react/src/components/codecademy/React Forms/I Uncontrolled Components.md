# Cosa sono gli Uncontrolled Components?



Supponiamo che tu stia sviluppando un’applicazione React e abbia bisogno di ottenere alcuni input dagli utenti. 
Utilizzi un elemento `<input>` e segui l’approccio consigliato, rendendolo un controlled component. 
Ma sapevi che è possibile creare anche uncontrolled components?

Questo articolo spiega cosa sono gli uncontrolled components, in cosa sono simili e in cosa differiscono dai controlled components, e quando è opportuno utilizzarli nelle applicazioni React.

## Controlled Components

Iniziamo con un breve ripasso dei controlled components.
Ricorda che, sebbene gli elementi dei form (`<input>`, `<textarea>`, ecc.) siano in grado di gestire autonomamente il proprio stato interno, in React si preferisce generalmente mantenere qualsiasi valore di stato mutabile all’interno dello stato del componente.

Per ottenere il controllo sullo stato interno di un elemento di form, possiamo fornire la prop value all’elemento `<input>` e assegnarle una variabile di stato del componente. 
_In questo modo, il valore visualizzato dall’input è sempre sincronizzato con lo stato React, che diventa l’unica fonte di verità_.

Considera questo esempio di controlled component utilizzato per ricevere numeri di telefono.
Osserva come lo stato interno del form (number) venga creato tramite useState e aggiornato all’interno della funzione handleChange.

```jsx
import ReactDOM from "react-dom";
import React, { useState } from "react";

function PhoneNumberForm() {
  const [number, setNumber] = useState(0);

  const handleChange = (e) => {
    const newNumber = e.target.value;

    if (!Number.isNaN(Number(newNumber)) && newNumber.length <= 10) {
      setNumber(e.target.value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Sending confirmation code to ${number}.`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Phone Number:
        <input type="tel" value={number} onChange={handleChange} />
      </label>
      <input type="submit" value="Submit" />
    </form>
  );
}

export default PhoneNumberForm;

```

In questo esempio, il componente PhoneNumberForm controlla l’elemento `<input>` assegnando il proprio valore di stato number alla prop value. 
In questo modo viene di fatto disattivato il comportamento predefinito dell’elemento di form, che normalmente gestirebbe autonomamente il proprio stato.

Per mantenere aggiornato il valore dello stato number, viene registrato un gestore dell’evento onChange, che aggiorna lo stato ogni volta che viene rilevata una modifica.

Con questo approccio è possibile eseguire una validazione immediata a ogni cambiamento del form. 
In questo caso, ad esempio, possiamo assicurarci che vengano inseriti solo numeri e che il valore non superi i 10 caratteri di lunghezza (come mostrato nella funzione handleChange()).

Sebbene questo tipo di validazione “a ogni modifica” sia piuttosto comune, in alcune situazioni potremmo essere interessati al valore del form solo dopo l’invio. 
In questi casi, mantenere il valore dell’input aggiornato a ogni singola modifica può risultare eccessivo. È proprio in questi scenari che entrano in gioco gli uncontrolled components.


### Uncontrolled Components

**Un uncontrolled component è un elemento di form che mantiene il proprio stato nel DOM.**
Invece di utilizzare lo stato del componente per gestire il valore dell’input e aggiornarlo a ogni modifica, è possibile usare una ref per recuperare il valore direttamente dal DOM solo quando necessario.

Secondo React:

**Le ref forniscono un modo per accedere ai nodi del DOM o agli elementi React creati nel metodo di render.**

Per creare un uncontrolled component, si inizia creando una ref tramite il metodo useRef().
*Questo metodo restituisce un oggetto con una proprietà .current, che fa riferimento al nodo del DOM a cui la ref è collegata.*

L’oggetto ref viene associato a un elemento di form tramite l’attributo ref.
Ogni volta che è necessario leggere il valore di quell’elemento, è sufficiente accedere alla proprietà .current della ref, ottenendo così il valore direttamente dal DOM.

Diamo un’occhiata allo stesso componente PhoneNumberForm, ora implementato come uncontrolled component usando una ref.
Nota come la validazione del numero di telefono venga comunque eseguita, ma solo dopo che il form è stato inviato.

```jsx
import ReactDOM from "react-dom";
import React from "react";

function PhoneNumberForm() {
  const numberRef = React.useRef();

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    const number = numberRef.current.value;

    if (Number.isNaN(Number(number))) {
      alert('Error: Only numbers allowed.')
    }
    else if (number.length >= 10) {
      alert('Error: Number length exceeded 10 digits.')
    }
    else {
      alert(`Sending confirmation code to ${number}.`);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Phone Number:
        <input type="tel" ref={numberRef} />
      </label>
      <input type="submit" value="Submit" />
    </form>
  );
}

export default PhoneNumberForm;

```

In questo esempio, l’oggetto numberRef viene creato e poi collegato all’elemento di form `<input>`:

```jsx
const numberRef = React.useRef();

// ...

<input type="text" ref={numberRef} />

```

All’interno di handleSubmit, il valore di quell’elemento di form può essere recuperato dal nodo DOM memorizzato in numberRef.current:
```jsx
const number = numberRef.current.value;
```

Nota: i nodi DOM di `<input>` sono istanze di HTMLInputElement, quindi i loro valori possono essere ottenuti tramite la proprietà `.value`. 
Altri elementi di form possono utilizzare proprietà diverse per accedere ai loro valori.

### Quando usare un Uncontrolled Component?

In alcuni casi, creare uncontrolled components può risultare più veloce e semplice rispetto ai controlled components.
Tuttavia, dato che si discosta dal pattern React di memorizzare i dati mutabili nello stato del componente, i controlled components sono comunque consigliati nella maggior parte dei casi.

C’è una situazione in cui gli uncontrolled components devono essere utilizzati necessariamente: 
gli elementi `<input>` con l’attributo type="file".
Il valore di questo tipo di input può essere impostato solo dall’utente e non programmando, quindi l’unico modo per recuperarne il valore è tramite una ref.

Considera questo programma che accetta un file da caricare tramite l’elemento `<input type='file'>` e ne stampa la dimensione in kilobyte.

```jsx
import ReactDOM from "react-dom";
import React, { useState } from "react";

function PhoneNumberForm() {
  const fileRef = React.useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const size = fileRef.current.files[0].size;
    alert(
      `This file is ${size} bytes`
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        <input type="file" ref={fileRef} />
      </label>
      <input type="submit" value="Submit" />
    </form>
  );
}

export default PhoneNumberForm;

```

In questo esempio, creiamo nuovamente una ref usando il metodo React.createRef() e la colleghiamo all’elemento di form `<input>`.
Il file caricato viene memorizzato nell’array-like FileList restituito da fileRef.current.files e la proprietà .size di questo file viene letta quando l’utente invia il form.

### Riepilogo

*Nella documentazione di React sugli uncontrolled components viene raccomandato di usare i controlled components ogni volta che è possibile*.
I controlled components non solo permettono di tracciare le modifiche a ogni inserimento dell’utente, ma seguono meglio il pattern di React di memorizzare dati mutabili nello stato del componente.

Detto ciò, ci sono situazioni in cui gli uncontrolled components hanno vantaggi.
**Se hai bisogno di accedere al valore del form solo al momento dell’invio, oppure stai usando un elemento `<input type='file'>`, allora gli uncontrolled components possono essere uno strumento utile da conoscere e utilizzare in React**.