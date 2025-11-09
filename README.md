# Task Manager - Webová verze pro testování

Toto je webová verze Task Manageru pro testování v prohlížeči na Windows.

## Požadavky

- **Node.js** 18.0 nebo novější
- **npm** nebo **yarn**

## Instalace

1. Otevřete terminál v složce `web`
2. Nainstalujte závislosti:

```bash
npm install
```

nebo

```bash
yarn install
```

## Spuštění

Spusťte vývojový server:

```bash
npm run dev
```

nebo

```bash
yarn dev
```

Aplikace poběží na: **http://localhost:3000**

Otevřete tento odkaz v prohlížeči (Chrome, Firefox, Edge, atd.)

## Co můžete testovat

✅ **Vytvoření domácnosti**
- Zadejte název domácnosti
- Vyberte místnosti (s defaultními návrhy)
- Klikněte na "Vytvořit domácnost"

✅ **Vytváření úkolů**
- Klikněte na "Nový úkol"
- Vyplňte název, popis, místnost
- Zvolte obtížnost
- Nastavte frekvenci (každých X dní, dny v týdnu, den v měsíci, datum v roce)
- Vytvořte úkol

✅ **Dashboard**
- Zobrazí se vaše úkoly
- Kalendář s úkoly
- Statistiky (počet úkolů, splněno, body)

✅ **Splnění úkolů**
- Klikněte na "Splnit" u úkolu
- Body se automaticky přičtou

## Funkce

- ✅ Vytvoření domácnosti s místnostmi
- ✅ Vytváření úkolů s různými frekvencemi
- ✅ Dashboard s kalendářem
- ✅ Splnění úkolů a bodový systém
- ✅ Lokální ukládání (v paměti prozatím)

## Poznámky

- Data se ukládají pouze v paměti (po obnovení stránky se resetují)
- Pro trvalé ukládání by bylo potřeba přidat backend (Firebase, vlastní API, atd.)
- Toto je testovací verze pro ověření konceptu

## Build pro produkci

```bash
npm run build
npm start
```

## Struktura

- `app/` - Next.js app router (stránky)
- `components/` - React komponenty
- `lib/` - Utilities a services
- `types/` - TypeScript typy
- `public/` - Statické soubory

## Další kroky

1. Přidat backend (Firebase nebo vlastní API)
2. Přidat autentizaci
3. Přidat více uživatelů do domácnosti
4. Přidat gamifikaci (avatar, domácnost)
5. Přidat notifikace



