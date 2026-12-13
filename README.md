# FitBook

## Opis aplikacije
FitBook je spletna aplikacija za rezervacijo terminov v fitnesu. Namen aplikacije je, da lahko uporabniki na enem mestu pogledajo treninge, proste termine in svoje rezervacije. Namenjena je obiskovalcem fitnesa, trenerjem in administratorjem.

## Načrtovane funkcionalnosti
- Registracija, prijava in odjava
- Pregled in iskanje treningov
- Rezervacija in odpoved termina
- Pregled svojih rezervacij
- Urejanje treningov in terminov
- Kontakt in informacije o fitnesu

## Uporabniške vloge
Uporabnik lahko pregleduje treninge in rezervira termine.
Administrator lahko ureja treninge, termine, uporabnike in rezervacije.

Za zdaj so podatki samo primeri in obrazci še ne shranjujejo podatkov.

## Podatkovna baza
V prihodnosti bi aplikacija shranjevala naslednje podatke:
- User – ID, ime, email, zgoščeno geslo (passwordHash) in vloga
- Training – ID, ime treninga, opis in težavnost
- Session – ID, ID treninga, čas in število mest
- Booking – ID, ID uporabnika, ID termina in stanje rezervacije

En trening ima lahko več terminov. En uporabnik ima lahko več rezervacij. Na en termin se lahko prijavi več uporabnikov.

## Komponente

| Komponenta | Namen |
|---|---|
| App | Glavna komponenta |
| Header | Glava strani |
| Nav | Navigacija med stranmi |
| Footer | Noga strani |
| Home | Domača stran |
| Trainings | Pregled treningov |
| Bookings | Pregled rezervacij |
| Login | Prijava |
| Register | Registracija |
| Contact | Kontakt |
| Admin | Stran za administratorja |
| TrainingCard | Kartica treninga |
| InfoCard | Kartica z informacijami |

Skupaj je 13 komponent. TrainingCard in InfoCard se uporabljata na več straneh, da ni treba večkrat pisati iste kode. App povezuje glavo, navigacijo, vsebino in nogo strani. RouterOutlet omogoča prikaz različnih strani.

## Uporabljene tehnologije
- Angular 19
- TypeScript
- HTML
- CSS
- Angular Material
- Font Awesome
- Node.js 22

Uporabljene Material komponente so toolbar, button, card, form-field, input in chips. V aplikaciji je tudi 8 različnih Font Awesome ikon, ki so uvožene prek TypeScripta.

## Zagon aplikacije

```bash
npm install
npm start
```

Aplikacijo odpremo na http://localhost:4200.

Za preverjanje prevajanja uporabimo:

```bash
npm run build
```

## Tedenski načrt in pregled rezultatov

| Načrtovani datum | Načrt dela | Končni rezultat | Težave in omejitve | Naslednji korak |
|---|---|---|---|---|
| 4. 11. 2026 | Načrtovanje aplikacije | Ideja FitBook, osnutki in podatkovni model | Določitev obsega aplikacije | Izdelava komponent |
| 11. 11. 2026 | Izdelava osnovne strukture | Glava, navigacija, noga in komponente | Povezovanje strani | Izdelava obrazcev |
| 18. 11. 2026 | Izdelava uporabniškega vmesnika | Sedem različnih strani in obrazci | Obrazci brez shranjevanja podatkov | Urejanje videza |
| 25. 11. 2026 | Oblikovanje aplikacije | CSS, TrainingCard in InfoCard | Prilagoditev mobilnim zaslonom | Dodajanje knjižnic |
| 2. 12. 2026 | Angular Material in Font Awesome | Šest vrst Material komponent in osem ikon | Usklajevanje videza | Testiranje |
| 9. 12. 2026 | Testiranje in dokumentacija | Uspešen zagon, build, mobilni prikaz in GitHub | Manjkajoča ikona favicon.ico | Oddaja projekta |

Datumi predstavljajo načrtovane termine dela, rezultati pa stanje končnega projekta.

## Dnevnik dela

13. 12. 2026:
- Aplikacijo sem zagnal na Windowsu.
- Preveril sem prikaz vseh sedmih strani.
- Naredil sem posnetke zaslona.
- Projekt sem naložil na GitHub.
- V GitHub Projects sem uredil načrt dela.
- Z ukazom npm run build sem preveril prevajanje projekta. Prevajanje je bilo uspešno.
- Preveril sem mobilni prikaz domače strani na velikosti iPhone 16.
- V konzoli se je pojavila napaka 404 zaradi manjkajoče ikone favicon.ico. Ta ne vpliva na delovanje aplikacije.

Dejanski potek dela po posameznih tednih ni bil sproti zabeležen v tem dnevniku.

## Načrt dela

Za organizacijo nalog uporabljam GitHub Projects.

https://github.com/users/Merccoder/projects/1

## Osnutki in posnetki zaslona

Osnutki strani so v datotekah osnutki-zaslonov.png in osnutki.html.

Posnetki aplikacije so v mapi posnetki-zaslona.

## Nadaljnji razvoj

V prihodnosti bi dodali Node.js strežnik, REST API in podatkovno bazo. Uredili bi pravo prijavo, registracijo, varno shranjevanje gesel in rezervacijo terminov. Dodali bi tudi preverjanje prostih mest in pravic uporabnikov.

Za zdaj je narejen samo frontend aplikacije. Stran za administratorja je dostopna vsem in obrazci še ne shranjujejo podatkov.
