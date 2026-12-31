# Onderzoekscompetentie (ONDCOMP)

Startpagina met alle webapps voor onderzoekscompetentie, Mariagaarde secundair.

**Deze repository is openbaar.** Zet er geen namen, punten of verbetersleutels in.

## Wat staat waar?

| Bestand of map | Waarvoor |
|---|---|
| `apps/` | Eén map per webapp, met daarin `index.html` |
| `lesson.json` | De lijst met apps op de startpagina |
| `index.html` | De startpagina voor leerlingen |
| `beheer.html` | Hulppagina om de lijst aan te passen |
| `ondcomp.js`, `stijl.css`, `terug.js`, `logo.png`, `vormen.png` | Horen bij de startpagina, niet verwijderen |

## Een app toevoegen

1. Maak op je computer een map met een korte naam, bijvoorbeeld `bronnen`. Gebruik geen spaties of accenten.
2. Zet je webapp in die map. Het bestand moet `index.html` heten.
3. Open hier de map `apps`, kies **Add file → Upload files**, sleep je map in het venster en klik op **Commit changes**.
4. Open `beheer.html` op je site, kies **App toevoegen** en vul het formulier in.
5. Volg de stappen onder **Zet je wijzigingen online**.

Wil je in de app een link terug naar de startpagina? Plak dan deze regel in het bestand, net voor `</body>`:

```html
<script src="../../terug.js"></script>
```

## Een app verbergen of verwijderen

- **Verbergen:** kies **Verberg** op de beheerpagina en zet de nieuwe lijst online. De app zelf blijft bereikbaar voor wie het adres kent.
- **Verwijderen:** kies **Verwijder** op de beheerpagina en zet de nieuwe lijst online. Verwijder daarna ook de map in `apps`, anders blijft de app bereikbaar.

## Een app bijwerken

Upload het nieuwe `index.html` in dezelfde map. De lijst hoef je niet aan te passen.

## Loopt er iets mis?

Open `lesson.json` op GitHub, klik op **History** en neem de inhoud van een vorige versie terug over.
