# Cleaner SMP – Christmas Giveaway

Kostenloses Starterprojekt für Cloudflare Pages + Cloudflare D1.

## Enthalten
- Öffentliche Giveaway-Seite mit Minecraft-Namen und Teilnehmerzahl
- Eine Teilnahme pro Minecraft-Name
- Admin-Login, Teilnehmerliste, Löschen, Giveaway schließen/öffnen
- Zufällige Auslosung: 1× Cleaner++, 1× Cleaner+, 1× VIP
- Gewinner werden gespeichert und öffentlich angezeigt

## 1. Cloudflare vorbereiten
1. Erstelle ein kostenloses Konto: https://dash.cloudflare.com/
2. Erstelle eine **D1 Database** namens `cleaner-giveaway`.
3. Öffne die Datenbank → Console und führe `schema.sql` vollständig aus.
4. Lade dieses Projekt in ein GitHub-Repository hoch.
5. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
6. Wähle das Repository. Build command leer lassen, Build output directory: `/`.
7. Nach dem ersten Deploy: Settings → Functions → D1 database bindings:
   - Variable name: `DB`
   - D1 database: `cleaner-giveaway`
8. Unter Settings → Variables and Secrets → Add:
   - `ADMIN_PASSWORD` (Secret): ein langes, eigenes Admin-Passwort
   - `SESSION_SECRET` (Secret): eine lange zufällige Zeichenfolge (mind. 32 Zeichen)
9. Neu deployen.

## 2. Lokal testen
Cloudflare Pages Functions brauchen Wrangler. In einem Terminal im Projektordner:
```bash
npm install
npx wrangler pages dev .
```
Lege für lokale Entwicklung `.dev.vars` mit `ADMIN_PASSWORD` und `SESSION_SECRET` an. Nicht hochladen.

## 3. Wichtig
- Teile niemals dein Admin-Passwort oder `SESSION_SECRET`.
- Setze beide Secrets nur im Cloudflare-Dashboard.
- Dies ist ein Giveaway-Tool, kein Minecraft-/Mojang-Account-Login. Teilnehmer geben nur ihren öffentlichen Minecraft-Namen ein.
- Die Website speichert Namen und Teilnahmezeit. Veröffentliche vor dem Start eine kurze Datenschutzhinweis-Seite/Erklärung und lösche die Daten nach dem Giveaway, sobald du sie nicht mehr brauchst.
- Die kostenlose Cloudflare-Nutzung hat Limits und Bedingungen; prüfe sie vor einem größeren Event.
