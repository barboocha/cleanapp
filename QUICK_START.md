# Rychlý start - Webová verze

## Krok 1: Otevřete terminál

Otevřete PowerShell nebo Command Prompt a přejděte do složky `web`:

```bash
cd web
```

## Krok 2: Nainstalujte Node.js (pokud ho nemáte)

1. Jděte na https://nodejs.org/
2. Stáhněte LTS verzi (doporučeno)
3. Nainstalujte
4. Ověřte instalaci:

```bash
node --version
npm --version
```

Měli byste vidět čísla verzí.

## Krok 3: Nainstalujte závislosti

V terminálu v složce `web` spusťte:

```bash
npm install
```

Toto může trvat 1-2 minuty.

## Krok 4: Spusťte aplikaci

```bash
npm run dev
```

Měli byste vidět:

```
  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
```

## Krok 5: Otevřete v prohlížeči

Otevřete prohlížeč (Chrome, Firefox, Edge) a jděte na:

**http://localhost:3000**

## Hotovo! 🎉

Aplikace by se měla zobrazit. Můžete:

1. **Vytvořit domácnost** - Zadejte název a vyberte místnosti
2. **Vytvořit úkol** - Klikněte na "Nový úkol"
3. **Splnit úkol** - Klikněte na "Splnit"
4. **Prohlédnout kalendář** - Zobrazí se úkoly v kalendáři

## Problémy?

### Chyba: "npm není rozpoznán"
- Node.js není nainstalovaný nebo není v PATH
- Zkuste restartovat terminál po instalaci Node.js

### Chyba: "Port 3000 je již používán"
- Buď zavřete jinou aplikaci na portu 3000
- Nebo změňte port v `package.json` (přidejte `-p 3001`)

### Aplikace se nespustí
- Zkontrolujte, že jste v složce `web`
- Zkuste smazat `node_modules` a spustit `npm install` znovu

## Zastavení aplikace

V terminálu stiskněte `Ctrl + C`



