# PIXELFORGE

Statický web v HTML, CSS a JavaScriptu. Nevyžaduje build nástroje ani backend.

## Spuštění
Otevři `index.html` v prohlížeči nebo nahraj celý obsah této složky do kořenové složky GitHub Pages repozitáře.

## Funkce
- Responzivní portfolio projektů.
- Sekce služeb a orientační ceník.
- Přepínání češtiny a angličtiny (CZ / EN) s vlastními obrysovými ikonami vlajek.
- Světlý a tmavý režim s vlastními SVG ikonami.
- Kontaktní formulář odesílající poptávky přes Cloudflare Worker a Gmail API na `info.webylevne@gmail.com`.
- Stav odesílání, potvrzení úspěchu a chybová hláška v češtině i angličtině.
- Nastavení jazyka a vzhledu se ukládá v prohlížeči.
- Běžné kopírování a označování textu je omezeno.

## Poptávkový formulář
Formulář odesílá požadavek metodou HTTPS POST na Cloudflare Worker `https://pixelforge-mail.sds-0a7.workers.dev/send`. Worker následně využívá Gmail API a doručuje zprávy na `info.webylevne@gmail.com`. E-mail návštěvníka je předán jako kontaktní adresa pro odpověď. OAuth údaje a refresh token zůstávají pouze v Cloudflare Secrets; nejsou součástí tohoto repozitáře.

Při nasazení musí být v Cloudflare proměnná `ALLOWED_ORIGIN` nastavena na `https://weby-levne.github.io`. Formulář se musí načítat přes HTTPS, aby prohlížeč mohl bezpečně zavolat Worker.

## Poznámka k cenám
Ceny jsou orientační příklady a je potřeba je před zveřejněním upravit podle skutečně nabízených služeb a podmínek.

## GitHub Pages
Nahraj soubory `index.html`, `styles.css`, `script.js`, složku `assets` a `.nojekyll` přímo do kořenové složky repozitáře. Nenahrávej ZIP jako jediný soubor.
