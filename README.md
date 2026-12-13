# FitBook
FitBook je spletna aplikacija za rezervacijo terminov v fitnesu. Namen je, da imajo obiskovalci na enem mestu vse treninge in termine, namesto da se za vsak termin dogovarjajo posebej. Namenjena je obiskovalcem fitnesa, trenerjem in administratorjem.

## Funkcionalnosti in pravice
Uporabnik: registracija, prijava, odjava, iskanje treningov, rezervacija in odpoved termina, pregled rezervacij. Administrator: urejanje treningov, terminov, uporabnikov in rezervacij. Kontakt in informacije so javni. Za zdaj se lahko premikamo med stranmi. Podatki so samo primeri, obrazci pa še ne shranjujejo podatkov.

## Podatkovni model (načrt)
- User(id, name, email, passwordHash, role)
- Training(id, name, description, level)
- Session(id, trainingId, startTime, capacity)
- Booking(id, userId, sessionId, status)
- Training 1:N Session; User 1:N Booking; Session 1:N Booking.

## Komponente
App → Header, Nav, RouterOutlet, Footer. RouterOutlet prikazuje Home, Trainings, Bookings, Login, Register, Contact ali Admin. Home in Trainings ponovno uporabljata TrainingCard; Home, Bookings, Contact in Admin uporabljajo InfoCard. Skupaj 13 komponent z App.

## Tehnologije in zagon
Angular 19, TypeScript, HTML, CSS, Angular Material (toolbar, button, card, form-field, input, chips), Font Awesome (8 ikon prek TypeScripta). Node.js 22.
```bash
npm install
npm start
```
Odpri http://localhost:4200. Za produkcijsko prevajanje: `npm run build`.

## Tedenski načrt in dnevnik dela
Spodaj je načrt po tednih. Dejanski potek dela po posameznih tednih še ni vpisan.

| Teden | Načrt | Dejanski rezultat / težave | Naslednji korak |
|---|---|---|---|
| 1 | Ideja, model, osnutki | Dopolni | Komponente |
| 2 | Struktura in navigacija | Dopolni | Obrazci |
| 3 | Prikazi in obrazci | Dopolni | Ponovna uporaba |
| 4 | Skupne komponente, CSS | Dopolni | Knjižnice |
| 5 | Material in ikone | Dopolni | Testiranje |
| 6 | Test, dokumentacija, oddaja | Dopolni | Backend |

## Nadaljnji razvoj
Kasneje bi dodali strežnik v Node.js, REST API in podatkovno bazo. Takrat bi uredili pravo prijavo, varno shranjevanje gesel, preverjanje pravic, iskanje in rezervacije. Pri rezervaciji bi preverili tudi število prostih mest. Za zdaj je stran za administratorja dostopna vsem in obrazci ne shranjujejo podatkov.

## Opis posameznih komponent
| Komponenta | Naloga |
|---|---|
| App | Osnovna postavitev in usmerjanje |
| Header | Ime in znak aplikacije |
| Nav | Povezave med stranmi |
| Footer | Noga aplikacije |
| Home | Uvod in priljubljene vadbe |
| Trainings | Ponudba in osnutek iskanja |
| Bookings | Vzorčne rezervacije |
| Login | Obrazec prijave |
| Register | Obrazec registracije |
| Contact | Informacije in kontakt |
| Admin | Predogled upravljanja |
| TrainingCard | Večkrat uporabna kartica treninga |
| InfoCard | Večkrat uporabna informacijska kartica |

## Stanje preverjanja – 13. 12. 2026
Na Windowsu je aplikacija prikazala vseh sedem strani. Posnetki so v mapi `posnetki-zaslona`. Preverjanje z ukazom `npm run build` in prikaz na telefonu še nista zabeležena. Obrazci so za zdaj samo za prikaz.

## Osnutki in organizacija
Osnutki so v `osnutki-zaslonov.png` in `osnutki.html`. Načrt nalog je v `nacrt-dela.csv`, pregled stanja pa v `pregled-nalog.html`. Pregled nalog prikazuje stanje na dan 13. 12. 2026.
