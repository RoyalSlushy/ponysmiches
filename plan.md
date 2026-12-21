# PoNy's Miches: the plan and the copy

Kind: place (page type place, site-kind other). A seafood-focused Mexican bar and grill in Downtown Phoenix.

Deal: place hero, now a full-screen cover after casacorazonrestaurant.com (the client's reference for structure and scroll motion) · nav-split, clear over the cover and solid once scrolled · footer-columns · rhythm: photo bands between text-and-photo sections · buttons solid · mark stack · type moment address · close: a full-bleed booking band · moment picture-develops in #story · palette: teals on a black ground at the client's request (#050707 ground, #2ec4b6 teal from the aqua neon in their photographs, #7fe3d8 headings), the token block printed by start.mjs brand; the logo recoloured teal · headings from the client's Adobe Fonts kit (bcx0xsy): Strenuous, uppercase, with Archivo for text (the font switch removed at the client's request); script kickers in Yellowtail with a small gap and a brush-stroke underline, kept on five headings only (hero, the table band, the sign band, Visit, the close); neon flicker on the cover title, the band titles and the street · radius square (place).

Voice: sensory facts in the second person (copy-registers 7), the story told as a dated scene (8) · Pairs: plain, not loud; warm by fact, never by adjective · Person: "you" for the guest, "we" for the crew; Pony and Analiz by name in the story only · Sentences: 8 to 16 words, one long one in the story · Humour: only the client's own neon line, quoted once · House words: michelada, ceviche, aguachile, tostada, PoNy's, Portland Street · Never: virtue words, invented reviews, a pun on the name.

## Screens

At the client's request every section takes its own content height, with one even space between sections (site.css: --sec), in place of the skill's one-section-per-screen rule. Structure and motion follow casacorazonrestaurant.com: a full-screen cover, then text-and-photo sections split by full-bleed photo bands, each heading with a script kicker and a star rule.

| # | id | idea | picture | motion |
|---|---|---|---|---|
| 1 | hero | what and where, open daily from 11; OpenTable and Toast named | the seafood platter from above (langostinos, shrimp, mussels), full screen, a soft dark scrim behind the words | entrance; the title flickers on like neon after the entrance; the photograph sinks and the words drift up and fade on scroll |
| 2 | story | tailgate 2020 to Portland Street 2026 | opening day, with the portrait being painted inset | picture-develops; the inset drifts against the page |
| - | band | Seafood for the whole table | a full table, full-bleed | parallax inside its frame |
| 2b | press | In the news: ABC15 video (click to play) and six articles, newest first (Phoenix New Times x3, Mouth by Southwest, ABC15 x2, all checked live Dec 9) | the ABC15 interview still | reveal |
| 3 | menu | the plates people come for, priced | four dishes, staggered 2x2 (one swipe row on phones), each tagged with its name and price | reveal; hover zoom |
| - | band | the sign: "Fue sin querer queriendo" | the neon over the portrait wall, full-bleed | parallax; neon title |
| 3b | signs | Read the walls: three neon signs from Jose Pacheco's media-night set (Hex's yellow dots) | three portrait photos; a swipe row on phones | reveal; hover zoom |
| 4 | drinks | micheladas from $9 | the cantarito and the Old Fashioned, tall, staggered | reveal; the second photograph drifts |
| 5 | visit | the street, the address and phone; the hours set like the door sign (a small neon OPEN sign lit only while open, today's row lit with a script "Today"), parking and access as sentences | the shopfront on opening day; the type moment `address` | open-now line; reveal |
| 6 | book | book a table | the room, full-bleed band | parallax; neon title |
| - | footer | links, the address and phone, the map | Google Maps embed, darkened, with an Open in Google Maps link | none |

Hex's Dec 8 list: the hero copy above; the F Around and Find Out steak tacos ($18) are the house favorite (lit tile on the home grid, a marked row on the home list and on menu.html#faafo); Instagram, Facebook and TikTok (@ponys_michesbar_phx) as labelled brand-colour buttons at the foot of Visit, in the footer of every page and in the phone menu; the Visit photo is now the storefront at night. Night photographs credited to Jose Pacheco in the footer.

Header and phone menu (Dec 9): the header logo is white on every page (logo-white-300.webp, the teal logo recoloured; the footer keeps the teal one). Under 1024px the menu is a sidebar from the right, with everything to tap in the lower half for the thumb: the page words stack up from the foot, then Follow us (Instagram, Facebook, TikTok), Order pickup and Call, and Book a table on the bottom edge. Its top holds the logo, today's open-now line and the address. The page behind dims and goes inert; it closes with the close button, a tap on the dimmed page, Escape or a swipe to the right. A sideways swipe anywhere on a phone or tablet opens it, except inside the dish strip and the neon wall (which scroll sideways) and the screen's outer 24px (the phone's own back and forward swipes).

Booking and pickup marks (Dec 9): every Book a table button carries the OpenTable mark and every Order pickup button the Toast mark (one SVG sprite per page, drawn in the button's text colour). Under the hero buttons the line reads "Tables book on [OpenTable logo]; pickup orders on [Toast logo]" (assets/img/brand). From 1400px wide the header shows the Instagram, Facebook and TikTok marks left of Order pickup. The footer's socials sit on their own row ("Follow PoNy's") between the links and the map, and the legal line adds "Website by Adrian Chavez, Galvez & Partners". The hero's open line drops "Closed," and reads "Opens today at 11 a.m." when the bar is shut. Archivo and Yellowtail are served from assets/fonts; the display face stays on the client's Adobe kit.

Address and phone: shown in full at the client's request (105 W Portland St, Phoenix, AZ 85003; (602) 633-6666), which overrides the skill's house rule 9. The phone is in the nav, the phone sheet, Visit, the close and the footer.

Glow: only the neon headings, the welcome and booking kickers, and the OPEN sign glow; content-section kickers are flat. On phones the photo bands are 64% of a screen, so the page runs about 9.3 screens.

Scroll motion (site.js): reveals as each block comes on screen (the kicker writes in, the heading unmasks, photographs settle from 1.12), parallax photographs, section dots at 1200px and wider. All of it stays off when the visitor's system asks for reduced motion.

## Copy

### Hero

# Fresh Mariscos | Tacos | The Coldest Micheladas in Downtown

Fresh Ceviche, Aguachiles, Fish Tacos, Steak Tacos, Burgers & Full Bar on Portland St. Open now, until 8 p.m. (live; reads "Open every day from 11 a.m." without script)

(Hero title and line as Hex sent them on Dec 8. The bars are drawn teal on wide screens; on phones the three parts stack like a sign.)

Book a table

### Visit

## Find us in Downtown Phoenix

Come by / Our PHX Bar & Grill (the type moment)

105 W Portland St, Phoenix, AZ 85003; Get directions · Call (602) 633-6666 at the foot of the section

Opening hours: Sunday to Wednesday 11 a.m. to 8 p.m. Thursday 11 a.m. to 9 p.m. Friday and Saturday 11 a.m. to midnight.

Park in the public lot at Central Avenue and Portland Street. The restaurant is wheelchair accessible. For a big group or anything else, call (602) 633-6666.

### Menu

## Menu and prices

Most plates $10 to $45, micheladas $9 to $11. See the full menu.

Ceviches and aguachiles: Ceviche plate $18 · Tosticeviche $20 · Ceviche trio flight $40 · Aguachile verde $26

Tacos and plates: Baja style tacos $21 · Gobernador tacos $14 · Camarones zarandeados $26 · La Torre del Pony $40

Micheladas and cocktails: House classic, Pacifico $9 · Mango michelada $11 · Mango, non-alcoholic $8 · Pony's Marg $14

### Drinks (index.html#drinks)

Salud

## Micheladas from $9

PoNy's began in 2020 with its own michelada mix. The house classic is made with Pacifico. There are fruit micheladas too, and the full bar makes cocktails.

### Signs (index.html#signs)

## Read the walls

Jose Pacheco photographed these neon signs around the room on media night, April 22, 2026.

### Story

## From a tailgate to Central Phoenix

In 2020 Jose "Pony" Flores and Analiz Gonzalez sold michelada mix and ceviche off their truck's tailgate. A food truck followed, then a Goodyear counter in 2024. Portland Street opened on April 30, 2026, with table service, a full bar and an ocean-blue room.

See the room and the patio

### Room (room.html)

## An ocean-blue room with a jungle mural

The Mayan jungle mural is by local artist La Morena, under the neon that reads "PoNy's made me do it!". Ask about the patio and the private room.

### Questions (room.html)

## Questions before you come

Anything else: message us on Instagram.

- Do you take reservations? Yes, on OpenTable, for lunch and dinner every day.
- Is there a patio? Yes. Ask for a patio table in your OpenTable request.
- Can I book the private room? Yes. Book on OpenTable and ask for the private room in your request.
- Are there non-alcoholic micheladas? Yes: mango and passionfruit, $8 each, and more flavors at the bar.
- Is it kid-friendly? Yes. The kids menu has mozzarella sticks or chicken bites with fries, $8 each.
- Where do I park? In the public lot, on the southwest corner of Central Avenue and Portland Street.
- Is there happy hour, and when? Yes, at the full bar, Monday to Friday from 3 to 6 p.m. (assumed)
- Can I order pickup? Yes. Order pickup online and collect it at the bar.

### Close

## Book a table on Portland Street

Open until midnight on Friday and Saturday. Ask for the patio or the private room in your booking; for a big group, call (602) 633-6666.

Book a table

## Dec 9, later: order, marquee, side socials
- Section order: hero, story, press, seafood band, menu, drinks, walls (#signs), visit, book.
- "Fue sin querer queriendo" and "Read the walls" are one section: a 90s marquee of the sign band, three neon signs and the chandelier shot (Picflow 10). It pauses on hover/focus; reduced motion gets a plain scroll row.
- Footer subtitle: "Also in Goodyear, at 99th Ave & McDowell Rd" (links to Maps).
- Side socials: brand colours over the hero, white after it, hidden and inert once the footer's Follow row is in view.

## Dec 9, round 13: side menu, locations, Book band
- Footer subtitle names two other locations: Goodyear, and 99th Ave & McDowell Rd, each with its own Maps link.
- Book band buttons: 16px apart and 300px wide each on desktop; stacked 52px tall with a 14px gap on phones.
- Phone side menu: 72px tap-out strip on the left with the close button at its foot (the header X hides while open); a Ken Burns slideshow of five dishes with a larger logo at the top; a one-line "Open now · Maps" row just above the words; Order pickup and Call us, then Book a table, then Follow us.

## Dec 9, round 14: phone carousels and spacing
- Phones: the dish photos (Menu) and drink photos (Craft Cocktails) are carousels: swipe, Previous/Next buttons with dots, auto-advance every 4.5 s, back to the first after the last. They hold while touched, focused, off screen, with the menu open, or for reduced motion.
- A swipe to the right opens the side menu from the left; a swipe to the left opens it from the right. The header button opens it from the right.
- Phone header 68px tall (was 56); phone booking bar has 8px above and below its buttons.
- More space between Craft Cocktails and Read the walls on phones, and between the footer's logo block and its link columns.
- Visit buttons carry the OpenTable and Toast marks.

## Dec 9, round 15: side menu polish
- The dish photos at the top of the side menu fade out through a mask into the panel itself; the panel's side border is gone, so the photos run edge to edge.
- No line under Visit, the last word, so the list doesn't look like it continues.
- When a word no longer fits beside its arrow, "Food and drink" becomes "Food & Drinks"; if still too tight, all the words step down together (to 18px at the least). It resets on close and on desktop.
- Under 340px wide, the status line, buttons and socials shrink; on screens under 700px tall the photo area is shorter so Visit stays clear of the buttons.

## Dec 9, round 16
- Phone carousels: dots on the left, square Previous/Next buttons together on the right.
- Footer column titles 17px over 14px links.
- The side menu's close button is a tab attached to the panel's edge at the bottom, on whichever side the panel opened from.

## Dec 9, round 17
- Side menu opens as one piece: the panel no longer fades (the kit's sheet fade is turned off under 1024px), the close tab slides with the panel's edge, and the first dish photo is already showing.
- The star under each heading turns 144deg (two points, so it lands on itself) with ease-in-out, rests, and repeats every 6 s while on screen; still for reduced motion.
- room.html is now faq.html: the questions first (h1 "Questions before you come"), the three room photos under them with no heading text. room.html redirects. Nav says FAQ; the footer drops "The room".
- Menu page: three photos under each section heading (seafood, plates, drinks), a carousel on phones.
- Del Mar band: the client's table photo (shrimp platters, ceviche bowls, chips, michelada, old fashioned), 1440 and 1672 wide.

## Dec 9, round 18
- Side menu after scrolling: the scrolled header's blur made it the box the drawer measured from while the blur faded, so the drawer opened 68px tall. Open (and closing), the header drops the blur at once; the drawer is full height from the first frame wherever the page is.
- Drawer: Order pickup sizes to its words with 18px either side; Call us takes the rest.
- Reserve band: the storefront at night (Jose Pacheco, Picflow 03), sign above the heading; a full portrait version on phones.
- English/Spanish: i18n.js swaps every string, alt text, label and tab title for Spanish and back, kept in localStorage; open-now times, dates and prices by rule. Article headlines and outlet names stay as published. The toggle sits left of Order pickup on desktop and at the bottom right of the landing screen under 1024px. The Spanish should be read by a native speaker before launch.

## Dec 9, round 19
- Spanish back to English froze the page: words that are the same in both languages (Aguachile verde, Micheladas, Del mar) were written back with the same value, which still counts as a change, so the translator's own observer kept answering itself. It now skips words that don't change, forgets a node once it is back in English, and drops the records its own writes make.
- Language toggle: a two-way switch with the US and Mexican flags (drawn in SVG, so they show on Windows too). The language in use is the filled half; there is no border. Keyboard focus still gets a ring.
- FAQ: the heading is set smaller (34 to 52px) so it fits its column, sits at the top, and stays put beside the questions on desktop.
- Sub-page footer: space and a rule between the big Book a table bar and the footer links.
- Desktop side socials hide (and leave the tab order) once Visit ("Come by") is on screen, and come back when you scroll above it; on pages without Visit, at the footer's follow row.

## Dec 9, round 20
- Link previews: each page has its own 1200x630 card made from the client's photos, logo and fonts. Home is the logo over the chile shrimp pan with "Mariscos · Tacos · Micheladas" and the address (share.jpg). The menu card is the table of platters (share-menu.jpg) and the FAQ card the lit sign over the patio (share-faq.jpg). Image URLs are absolute on ponysmiches.vercel.app, with size and alt text.
- Titles and descriptions rewritten around what people search for (Mexican seafood, micheladas, Downtown Phoenix, menu with prices, reservations and parking), under about 65 and 160 characters. Canonical URLs, og:url, site name and locale added. The Spanish tab titles follow.
- Structured data for Google: Restaurant on the home page (address, phone, hours, cuisine, price range, menu, OpenTable, Toast, socials). The menu page lists every item with its price (9 sections, 55 items). The FAQ page has its questions, leaving out the happy hour answer, which is still an assumption.
- robots.txt and sitemap.xml for the three pages.
- Footer: the map sits 32px under the follow row (24px on phones), down from 80px.
- Visible headings unchanged (Craft Cocktails, Our PHX Bar & Grill were the client's picks).

## Dec 9, round 21
- Read the walls: the line under the heading is gone (the photographer stays credited in the footer).
- Header: the Toast link reads "Order" on desktop; the phone menu still says "Order pickup". Spanish: "Pedir" / "Pedir para llevar".
- Desktop side socials name themselves on hover and keyboard focus (Instagram, Facebook, TikTok), in the same pill as the section dots.
- Phones: the space between Craft Cocktails and Read the walls is about half what it was (109px from the carousel buttons to the kicker, was 221px).
- Book heading: "Book a table for PoNy's Bar & Grill" on all three pages (Spanish: "Reserva tu mesa en PoNy's Bar & Grill").
- Opening hours: "Today" sits on its own line above today's days; the times line up with the days.

## Dec 9, round 22
- Stars under the headings: the turn cycle is 2.6 s (1.3 s turn, 1.3 s rest), was 6 s with a 4.7 s rest. On first reveal the rule draws out from the left and pushes the star to its end while the star rolls in; the rule now sits in front of the star ("——★"). No motion for reduced motion or motion off.
- Menu page: the category headings (Ceviches, Aguachiles, Micheladas...) are set in Strenuous, uppercase, teal.
- Desktop side socials: white past the hero, back to their brand colours on hover and keyboard focus.

## Dec 9, round 23
- Menu page opening: "Menu and prices" now sits over the table of chile shrimp platters, ceviche, guacamole and drinks (the same photo as the menu link card). The left is darkened under the words, the food clear on the right, and the foot fades into the page. On phones the photo darkens under the text from the middle down.
- Menu sections (seafood, plates, drinks) sit closer: about 80px between the last row and the next heading on desktop (was about 130px), 48px on phones (was 72px).

## Dec 9, round 24
- Desktop side socials: the hover label is PoNy's handle on that network (@ponysmiches_barandgrill_phx, @ponysmiches, @ponys_michesbar_phx). Screen readers still hear Instagram, Facebook, TikTok.
- Footer map: Google's light map is filtered into the site's night-and-teal palette (greyed, inverted, tinted teal), and returns to full colour while the pointer is on it or it has focus, so it stays easy to read when in use.

## Dec 9, round 25
- Footer map: the round 24 teal filter is taken out; the map is back to its earlier dark look.
- Every link to another site (OpenTable, Toast, Google Maps, socials, press) opens in a new tab, with rel="noopener".
- The food-and-drink panel ends with "See the full menu" (desktop panel and phone menu).
- Over the landing photo, the header goes solid dark while the food-and-drink panel is open, on the panel's own 320ms delay, and clears again when it closes.
- Spanish: the neon ABIERTO sign now lights. It only lit when the status line started with "Open now", which the translation changes to "Abierto ahora".

## Dec 11, round 26
- Side menu open line drops "Closed, " (EN and ES), same trim as the cover line.
- Drinks on menu.html rebuilt from the bar's drink menu PDF: micheladas (+$4 on any beer), virgin micheladas, N/A cocktails, seltzers and N/A beer, signature cocktails with ingredients, La Vecindad, classics, specialty shots (no prices in the PDF), draft beer 16/22 oz, bottles and cans.
- FAQ answer on N/A micheladas updated; menu JSON-LD now lists every group (23 sections, 94 items).
- To confirm with the client: "Humpheys Hefeweizen" spelling, shot prices.

## Dec 11, round 27
- Home: Story ("From a tailgate to Central Phoenix") and In the news now follow Food and Drinks. Page dots and the hero's scroll cue follow the new order (cue goes to the menu).
- Full menu: a bottom bar names the part you're reading and links to the next one. Phones and tablets step group by group (Ceviches, Aguachiles, ...); desktop steps by the three sections, since the groups sit in columns there. It hides on the menu's opening screen, at the last item and over the footer, and sits above the phone action bar.

## Dec 11, round 28
- Menu bottom bar: on phones and tablets it is a full-width strip, the page's width, sitting flush on the Book / Order bar (its real height is measured). On desktop the pill keeps one width (520px) whatever the labels.
- Next no longer jumps: the page glides to the group in about half a second (ease-out), re-aiming every frame so photos loading above can't throw it off. A wheel, touch or key stops the glide; reduced motion jumps straight there.

## Dec 11, round 29
- Menu bottom bar: the last step is now "Next: Book a table" (the footer), on every width.
- Sinking fix: on phones the strip now lives inside the Book / Order bar (site.js moves it in under 640px and back out above), so the two move as one block whatever the phone's toolbar or text size does. The measured-offset approach is gone.
- Drawer: Food and drink is a plain link, no submenu or chevron.
- Mega menu: "See the full menu" is a secondary (ghost) button.
- Home: the Del mar band now sits between Food and Drinks.

## Dec 11, round 30
- The clay-cup photo is the PoNy Chicc ($15), not a cantarito: tags, alt text, mega menu card and the home drinks list now say so, and the photos link to Signature cocktails.
- The beaded-glass photo is PoNy's Marg ($14): it now carries that tag and alt text.
- Footer credit on every page: "Website by Galvez & Partners Marketing and Advertising", linked to galvezandpartners.com (new tab, underlined, teal on hover).

## Dec 11, round 31
- Del mar band: new photo (seafood tower, ceviches, tacos). The source is 700px wide, so the band uses a 1400px upscale; a larger original would be sharper.

## Dec 11, round 32
- FAQ: the photo trio under the questions is gone; the page is the FAQ alone.
- New story.html: the story (as the page's h1) and In the news, with View more. Nav "Story" on every page points to it; footer "Our story" and "In the news" too. In sitemap.xml.
- Home keeps the short story section, now with an "Our story and the news" link; In the news left the home page (and its dot).

## Dec 14, round 33
- Footer copyright: 2027 (launch year) until then, the current year from 2027 on (site.js, [data-year]); 2027 is also in the HTML for no-script.

## Dec 15, round 34
- New Jose Pacheco gallery (147 photos, 21 dishes and drinks plus group shots). Used:
  - Full menu photo rows, now six per section (two rows of three on desktop, swipe on phones):
    - Seafood: ceviche trio, aguachile verde, aguachile negro, langostinos, aguachile tasajo, platter.
    - Plates: FAAFO tacos, FEZ burger, PoNy's style burger, Baja shrimp burger, Baja shrimp fries, wings.
    - Drinks: PoNy Chicc, Guadalupe Spritz, Ixchel, PoNy's Marg, ELG Old Fashioned, Mírala Eh!
  - Full menu backdrop: the wide table spread (group photo 074).
  - Dropdown cards on every page: new tasajo, langostinos, old fashioned and PoNy Chicc shots.
- "Aguachile negro" has no price tag: the menu lists one aguachile at $26 (verde). Confirm if negro is a separate item.
- Menu footer credits Jose Pacheco for the food and drink photographs.

## Dec 15, round 35
- Full menu photo strips: one row each, a carousel at every width (three across on desktop, two on tablets, one and a peek on phones). It moves on every 4.5 s, pauses under the mouse, a finger or focus, and while off screen; dots and arrows under it.
- Menu rows with a photo (18): the photo sits inset behind the row, darkened so the words read, and the row is a little taller. On hover the whole uncropped picture opens above the row (below it near the top of the screen). Phones show the backdrop only.
- Fixes: the "Baja shrimp burger" photo is the chicken sandwich (renamed, re-tagged $20); "Wings" is "PoNy Wings" (tag and menu row).
- Added an Agua de Rancho photo for its row.

## Dec 15, round 36
- Menu row photos now sit inside the row: right-aligned, 66% wide, fading out to the left (mask), cover-fit. On hover the photo widens to the full row (0.45 s). The pop-out preview and its -full images are gone.

## Dec 15, round 37
- Menu rows with a photo grow 64px taller on hover, the words sliding to the bottom (padding-top transition).
- Prices in the menu groups sit 14px in from the right edge.
- Carousels loop endlessly: copies of the photos follow the last one (hidden from readers and keys); Next from the last keeps moving forward, then jumps unseen to the real first; Previous from the first steps back onto the last. Desktop home strips that aren't carousels hide the copies.

## Dec 15, round 38
- Photo rows wait 0.8 s on hover before growing and widening the photo; leaving is immediate.
- Desktop bottom bar: only the Next button, its right edge on the page content's right edge.
- Full menu top: Ken Burns through six table photos (table spread, booth, overhead, fries, aguachile, micheladas), 6 s each, 36 s loop; still for reduced motion.
- Subtitle: "Ceviches, aguachiles and mariscos, tacos and burgers from the kitchen; micheladas, cocktails and cold beer from the bar. Vegan options on request." (no prices).

## Dec 15, round 39
- Row hover waits 0.5 s. The left fade is now an overlay (not a mask), so it holds while the row opens and only thins once the photo is full width (~0.95 s).
- Header "Food and drink" opens menu.html from every page (home pointed at its own #menu section).

## Dec 15, round 40
- Menu bottom bar: a Previous button (up arrow only, no border, no label) beside Next. It glides back to the part before the one on screen; from the first part, to the top of the menu. Screen readers hear "Previous section" ("Sección anterior").

## Dec 21, round 41
- Del mar band: searched the whole Picflow collection (Menu Photo Gallery, Photo Gallery, Grand Opening, Media Night, Videos; 696 photos) by image hash. The seafood tower photo is not in it, so the band keeps the 1400px version for now.
- Story section (home and story.html): removed the Downtown Phoenix skyline inset and the space it reserved.
- Walls marquee ("Fue sin querer queriendo"): removed the low-angle chandelier storefront shot and added four food photos between the signs: La Torre del PoNy, a shrimp cocktail, grilled prawns, Baja tacos (Photo Gallery, 4:5 crops at 500/1000).
- Reserve band: the chandelier storefront shot is now the backdrop (960/1280/1920, plus a 780x1170 phone crop), replacing the patio storefront.
- Spanish alt text added for the new photos.

## Dec 21, round 42
- Del mar band: replaced the client's 700px upload with Picflow Photo Gallery "Food Group Photos -9", an overhead seafood table (prawns, aguachile, three ceviches, shrimp cocktail, Baja tacos), at 960/1440/1920. The old band-spread files are removed.
- Home footer credit now reads "Photographs by Jose Pacheco", since every home photo is his.

## Dec 21, round 43
- Walls marquee: removed the burned-wood mural photo (the aqua "Fue sin querer queriendo" neon with Analiz and Pony). In its place is a full dining room at night from the Grand Opening gallery (photo 95): rattan pendant lights, the jungle mural and the "Live life" neon. 3:2 at 720/1440, with Spanish alt text. The band-sign files are removed.

## Dec 21, round 44
- Walls section: removed the dining room photo (the marquee is now seven tall tiles, food and neon alternating) and the "Read the walls" kicker.
