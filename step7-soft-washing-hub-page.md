# Step 7 — Soft Washing Hub Page (naya page: `soft-washing.html`)

> **YE FILE PUSH-THEN-DELETE WALI INSTRUCTION FILE HAI — COPY-PASTE TEXT NAHI HAI.**
> Is file ka naam hai: **`step7-soft-washing-hub-page.md`**
> Isko project folder se **bahar** save karein (masalan Desktop par). Agar ye project root mein aa jaye to Copilot ko commit se **pehle delete** karna hai — ye file website par public nahi honi chahiye.
> Kaam ka tareeqa: neeche wala instruction block copy karke VS Code Copilot chat mein paste karein aur is file ko Copilot ko dein (attach / reference karein). Copilot naya page banayega, sitemap update karega, 3 pages se link lagayega, is instruction file ko delete karega, phir commit + push karega. Us ke baad Muse live check karegi.

Site: https://flpressurewashingjacksonville.com — tayyar 2026-12-10. Phone: 877-270-5905

## Ye step kyun hai (Roman Urdu)

Site par soft washing ka zikr har jagah hai (homepage, house washing, roof page) lekin soft washing ka **apna page nahi hai** — `/soft-washing.html` par 404 aata hai. Sir Khurram ke notes ke mutabiq main topic ke saare sub-topics cover honay chahiyein (topical authority), aur "soft washing Jacksonville" ek alag search hai jis ke liye apna page chahiye. Ye page house washing wale page jaisa hi bana hai — wahi nav, footer, design aur schema pattern — taake site ek jaisi lage.

## Nazia ke liye — sirf ye karna hai

1. Neeche **"Copilot ko ye paste karein"** wala poora block copy karein.
2. VS Code mein apna project kholein, Copilot chat kholein, ye file (`step7-soft-washing-hub-page.md`) Copilot ko dein aur block paste kar dein.
3. Copilot kaam karke report dega. Wo report Muse ko bhej dein — Muse live check karegi ke page khulta hai, sitemap mein 30 URLs hain, aur teeno links lag gaye hain.
4. Kuch aur change nahi karna. Agar Copilot kuch poochay to screenshot bhej dein.

---

## Copilot ko ye paste karein (copy-ready instruction)

```text
Read the attached instruction file step7-soft-washing-hub-page.md and do exactly this, nothing more:

1. Create a new file soft-washing.html in the project root with the complete HTML given in the instruction file under "soft-washing.html — complete page HTML". Use it exactly as provided.
   - One safety check first: compare the header/nav, footer, and the styles.css version string (styles.css?v=...) in the provided HTML against the current house-washing.html in this repo. If the repo version differs, use the repo's current header/nav/footer/styles.css version in soft-washing.html instead, keeping everything else from the provided HTML unchanged. Report if you had to do this.
   - Do not change the title, meta description, canonical, OG/Twitter tags, favicon, JSON-LD schema, phone number (877-270-5905 / tel:+18772705905), or any body text.
2. Add the new page to sitemap.xml: copy the format of an existing <url> entry, with <loc>https://flpressurewashingjacksonville.com/soft-washing.html</loc> and <lastmod>2026-12-10</lastmod>. Do not change, remove, or reorder any existing entry. After editing, sitemap.xml must contain exactly 30 <url> entries and stay valid XML.
3. Add exactly three internal body links TO the new page (do not change any nav menu, do not add links anywhere else):
   a. index.html — in the "Pressure Washing or Soft Washing?" section, in the Soft Washing paragraph, link the words "how soft washing works" — add that phrase naturally at the end of the paragraph if needed — to soft-washing.html.
   b. house-washing.html — in the "Soft Washing vs. High-Pressure Washing" section, add one sentence linking the words "our soft washing service" to soft-washing.html.
   c. roof-soft-washing.html — in the intro or method section, add one sentence linking the words "soft washing for siding, screens and fences" to soft-washing.html.
   Use the same inline link style the site already uses for body links. Do not rewrite surrounding text beyond the one added sentence/phrase in each file.
4. Delete the instruction file step7-soft-washing-hub-page.md from the project root if it is there. It must NOT be committed.
5. Commit and push to main. Suggested commit message: "Add soft washing hub page, sitemap entry, and internal links"
6. Report exactly what changed: files created/edited/deleted, the sitemap URL count after the change, where each of the three links was added (file + section), and whether the header/nav/footer/styles.css version matched house-washing.html or had to be synced from it.

Do not touch any other file. Do not change prices (there are none), phone numbers, hours, or claims anywhere.
```

---

## `soft-washing.html` — complete page HTML

Copilot: create `soft-washing.html` in the project root with exactly this content (subject only to the header/nav/footer/styles.css sync check in step 1 above).

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="canonical" href="https://flpressurewashingjacksonville.com/soft-washing.html" />
    <title>Soft Washing Jacksonville, FL | Jacksonville Pressure Wash</title>
    <meta name="description" content="Soft washing in Jacksonville, FL for siding, stucco, shingle roofs and screens. Low pressure plus cleaning solution, with our 7-Day Satisfaction Check." />
    <link rel="icon" type="image/svg+xml" href="/assets/images/brand-mark.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:site_name" content="Jacksonville Pressure Wash" />
    <meta property="og:title" content="Soft Washing Jacksonville, FL | Jacksonville Pressure Wash" />
    <meta property="og:description" content="Soft washing in Jacksonville, FL for siding, stucco, shingle roofs and screens. Low pressure plus cleaning solution, with our 7-Day Satisfaction Check." />
    <meta property="og:url" content="https://flpressurewashingjacksonville.com/soft-washing.html" />
    <meta property="og:image" content="https://flpressurewashingjacksonville.com/assets/images/service-heroes/roof-soft-washing.jpg" />
    <meta property="og:image:alt" content="Soft Washing Jacksonville, FL | Jacksonville Pressure Wash" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Soft Washing Jacksonville, FL | Jacksonville Pressure Wash" />
    <meta name="twitter:description" content="Soft washing in Jacksonville, FL for siding, stucco, shingle roofs and screens. Low pressure plus cleaning solution, with our 7-Day Satisfaction Check." />
    <meta name="twitter:image" content="https://flpressurewashingjacksonville.com/assets/images/service-heroes/roof-soft-washing.jpg" />
      <link
      rel="preload"
      href="assets/fonts/manrope-latin-v23.woff2?v=20261106"
      as="font"
      type="font/woff2"
      crossorigin
    />
    <style>
      :root{--navy:#0d2f46;--navy-deep:#06253a;--teal:#C2042B;--teal-dark:#9E0222;--teal-text:#9E0222;--sky:#e7f7fb;--text:#143d57;--muted:#536779;--line:rgba(16,59,86,.1);--shadow-soft:0 12px 28px rgba(13,34,52,.06);--container:1200px;--radius-md:16px}
      @font-face{font-family:Manrope;font-style:normal;font-weight:400 800;font-display:swap;src:url('assets/fonts/manrope-latin-v23.woff2?v=20261106') format('woff2')}
      *{box-sizing:border-box}body{margin:0;font-family:Manrope,sans-serif;font-size:1.0625rem;line-height:1.7;background:#f5f9fb;color:var(--text);overflow-x:hidden}a{color:inherit;text-decoration:none}h1,h2,h3{margin:0;color:var(--navy);line-height:1.1}p{margin:0}.eyebrow{margin:0 0 18px;color:var(--teal-text);font-size:.82rem;letter-spacing:.22em;font-weight:800;text-transform:uppercase}.container{width:min(var(--container),calc(100% - 48px));margin:0 auto}
      .site-header{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:blur(10px);border-bottom:1px solid rgba(12,53,81,.08);box-shadow:0 4px 18px rgba(17,59,84,.04)}.header-inner{display:flex;align-items:center;justify-content:space-between;min-height:92px}.brand{display:inline-flex;align-items:center;gap:12px;color:var(--navy)}.brand-mark{width:52px;height:52px;flex:0 0 52px;display:grid;place-items:center}.brand-mark svg{display:none}.brand-mark:before{content:"";display:block;width:100%;height:100%;background:url("assets/images/brand-mark.svg?v=20261106") center/contain no-repeat}.brand-text{display:flex;flex-direction:column;line-height:1}.brand-name{font-size:1.05rem;font-weight:800;letter-spacing:.04em}.brand-sub{font-size:.82rem;font-weight:800;letter-spacing:.08em}.main-nav{display:flex;align-items:center;gap:28px;color:var(--navy);font-size:.95rem;font-weight:600}.nav-dropdown{position:relative}.nav-dropdown summary{position:relative;cursor:pointer;list-style:none}.nav-dropdown summary::-webkit-details-marker{display:none}.nav-dropdown summary:after{content:"";display:inline-block;width:6px;height:6px;margin:0 0 3px 8px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(45deg)}.nav-dropdown-menu{position:absolute;top:100%;left:0;z-index:60;display:grid;gap:2px;width:min(280px,calc(100vw - 32px));max-height:min(70vh,460px);padding:10px;color:var(--navy);background:#fff;border:1px solid var(--line);border-radius:8px;box-shadow:var(--shadow-soft);overflow-y:auto}.nav-dropdown:not([open])>.nav-dropdown-menu{display:none}.nav-dropdown-menu span,.nav-dropdown-menu a{display:block;padding:9px 10px;border-radius:4px;white-space:normal}.phone-cta,.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:999px;font-weight:800}.phone-cta{background:linear-gradient(135deg,var(--teal),#E8113B);color:#fff;padding:.85rem 1.3rem;box-shadow:0 12px 25px rgba(194,4,43,.32);font-size:.96rem}.phone-icon{width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center}.phone-icon svg{width:100%;height:100%}
      .hero{position:relative;width:100%;min-height:640px;display:flex;align-items:center;overflow:hidden;background:#06253a center 35%/cover no-repeat}.hero:before{position:absolute;inset:0;z-index:0;background:linear-gradient(90deg,rgba(6,38,52,.84),rgba(17,58,87,.52) 56%,rgba(9,35,54,.36));content:""}.hero-inner{position:relative;z-index:1;width:min(var(--container),calc(100% - 48px));padding:88px 0}.hero-copy{max-width:620px;color:#fff}.hero-copy .eyebrow{color:rgba(255,255,255,.86);font-size:.78rem;letter-spacing:.16em}.hero-copy h1{font-size:clamp(3.2rem,3.5vw,6rem);color:#fff;line-height:.96;font-weight:800}.hero-copy h1 span{color:var(--teal)}.sub-headline{margin-top:24px;color:rgba(255,255,255,.9);font-size:clamp(1.2rem,1.2vw + .8rem,2.1rem);line-height:1.25;font-weight:600}.cta-row{margin-top:38px;display:flex;flex-wrap:wrap;gap:18px}.btn{min-height:58px;padding:0 26px;border:1px solid transparent;font-size:1rem}.btn-primary{background:linear-gradient(135deg,var(--teal),var(--teal-dark));color:#fff}.btn-secondary{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.3)}
      .service-hero{position:relative;min-height:560px;display:flex;align-items:center;overflow:hidden}.service-hero-image,.service-hero-overlay{position:absolute;inset:0}.service-hero-image{background:url("assets/images/service-heroes/roof-soft-washing.jpg") center/cover}.service-hero-overlay{background:linear-gradient(90deg,rgba(5,35,49,.86),rgba(8,52,72,.56) 62%,rgba(8,39,58,.25))}.service-hero-inner{position:relative;z-index:1;padding:92px 0;color:#fff}.service-hero-inner h1{max-width:760px;color:#fff;font-size:clamp(2.8rem,5vw,5.3rem);line-height:1}.service-hero-inner>p:not(.eyebrow){max-width:640px;margin-top:24px;color:rgba(255,255,255,.86);font-size:1.2rem}
      .privacy-page{padding:72px 0 92px;background:linear-gradient(180deg,#eaf4fa 0,#f5f9fb 260px)}.privacy-content{max-width:900px;padding:48px 56px;background:#fff;border:1px solid var(--line);border-radius:var(--radius-md);box-shadow:var(--shadow-soft)}.privacy-content h1{margin:0 0 10px;color:var(--navy);font-size:clamp(2.2rem,4vw,3.4rem);line-height:1.1}
      @media(max-width:1080px){.main-nav{gap:18px;font-size:.82rem}}@media(max-width:820px){.header-inner{flex-wrap:wrap;gap:18px;padding:18px 0 14px}.main-nav{order:3;width:100%;justify-content:center;flex-wrap:wrap}.nav-dropdown-menu{left:50%;transform:translateX(-50%)}.hero{min-height:620px;background-position:center 38%}.service-hero{min-height:540px}}@media(max-width:620px){.container{width:min(var(--container),calc(100% - 26px))}.header-inner{justify-content:center}.brand{width:100%;justify-content:center}.main-nav{gap:12px 18px;font-size:.78rem}.hero{min-height:0;background-position:55% center}.hero-copy{text-align:center}.cta-row{justify-content:center}.service-hero-inner{padding:70px 0}.service-hero-inner h1{font-size:clamp(2.65rem,13vw,4rem)}.service-hero-inner>p:not(.eyebrow){font-size:1rem}.privacy-page{padding:42px 0 56px}.privacy-content{padding:30px 22px}.phone-cta{width:100%}}
    </style>
    <style>
      /* ---- House Washing redesign: Jacksonville Pressure Wash red palette ---- */
      :root{--red:#C2042B;--red-dark:#9E0222;--ink:#111111;--ink-soft:#1F1F1F;--paper:#FFFFFF;--soft:#F9F9F9;--cream:#FDF6E3;--muted2:#555555}
      body{background:#fff;color:#222}
      .rd-section{padding:88px 0}
      .rd-section-alt{background:var(--soft)}
      .rd-head{max-width:780px;margin:0 auto 52px;text-align:center}
      .rd-head.left{text-align:left;margin-left:0}
      .rd-kicker{margin:0 0 16px;color:var(--red);font-size:.82rem;letter-spacing:.22em;font-weight:800;text-transform:uppercase}
      .rd-head h2,.rd-h2{margin:0;color:var(--ink);font-size:clamp(2rem,3.4vw,2.9rem);line-height:1.08;font-weight:800;text-transform:uppercase;letter-spacing:.02em}
      .rd-head p{margin:18px 0 0;color:var(--muted2);font-size:1.1rem;line-height:1.65}
      .rd-h3{margin:0;color:var(--ink);font-size:1.6rem;line-height:1.2;font-weight:800;text-transform:uppercase;letter-spacing:.02em}
      /* Buttons: fully rounded pills */
      .rd-btn{display:inline-flex;align-items:center;justify-content:center;min-height:56px;padding:0 30px;border-radius:999px;font-weight:800;font-size:.95rem;text-transform:uppercase;letter-spacing:.04em;text-decoration:none;border:2px solid transparent;cursor:pointer}
      .rd-btn-red{background:var(--red);color:#fff}
      .rd-btn-red:hover{background:var(--red-dark)}
      .rd-btn-dark{background:var(--ink);color:#fff}
      .rd-btn-white{background:#fff;color:var(--red)}
      .rd-btn-outline{background:transparent;color:#fff;border-color:rgba(255,255,255,.75)}
      .rd-btn-outline-dark{background:transparent;color:var(--ink);border-color:var(--ink)}
      .rd-cta-row{display:flex;flex-wrap:wrap;gap:16px;justify-content:center}
      /* Hero: centred red card over the local photo */
      .service-hero{min-height:680px}
      .service-hero-overlay{background:linear-gradient(180deg,rgba(0,0,0,.62),rgba(0,0,0,.45) 55%,rgba(0,0,0,.62))}
      .service-hero-inner{display:flex;justify-content:center;padding:96px 0}
      .rd-hero-card{background:var(--red);border-radius:26px;padding:52px 48px;max-width:800px;text-align:center;color:#fff;box-shadow:0 28px 64px rgba(0,0,0,.4)}
      .rd-hero-card .rd-kicker{color:#fff;opacity:.92}
      .rd-hero-card h1{color:#fff;font-size:clamp(2.6rem,5vw,4rem);line-height:1.02;font-weight:800;text-transform:uppercase;letter-spacing:.02em}
      .rd-hero-card .rd-sub{margin:22px auto 0;max-width:620px;color:rgba(255,255,255,.94);font-size:1.2rem;line-height:1.55;font-weight:600}
      .rd-hero-card .rd-cta-row{margin-top:34px}
      .rd-trust{margin-top:26px;font-weight:800;font-size:.95rem;letter-spacing:.03em;color:#fff}
      .rd-trust span{opacity:.75;font-weight:600}
      /* Breadcrumb */
      .rd-crumb{padding:18px 0 0;font-size:.92rem;color:var(--muted2)}
      .rd-crumb a{color:var(--red);font-weight:700}
      /* Intro + photos + stats */
      .rd-intro{max-width:820px;margin:0 auto;text-align:center}
      .rd-intro p{margin:0 0 18px;color:#333;font-size:1.1rem;line-height:1.7}
      .rd-photo-row{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:44px}
      .rd-photo-row img{width:100%;height:230px;object-fit:cover;border-radius:18px;display:block}
      .rd-stat-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:44px}
      .rd-stat{background:#fff;border:1px solid #EDEDED;border-radius:18px;padding:24px 16px;text-align:center}
      .rd-stat strong{display:block;color:var(--ink);font-size:1.02rem;line-height:1.3;text-transform:uppercase;letter-spacing:.03em}
      .rd-stat span{display:block;margin-top:6px;color:var(--muted2);font-size:.92rem;line-height:1.5}
      /* Card grids */
      .rd-grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
      .rd-grid-auto{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:20px}
      .rd-card{background:#fff;border:1px solid #EDEDED;border-radius:18px;padding:30px 26px}
      .rd-card .rd-num{display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;background:var(--red);color:#fff;font-weight:800;font-size:1.05rem;margin-bottom:18px}
      .rd-card h3{margin:0 0 12px;color:var(--ink);font-size:1.45rem;line-height:1.2;font-weight:800;text-transform:uppercase;letter-spacing:.02em}
      .rd-card p{margin:0;color:var(--muted2);font-size:1rem;line-height:1.65}
      /* Dark process band */
      .rd-dark{background:var(--ink);color:#fff}
      .rd-dark .rd-head h2,.rd-dark .rd-h2{color:#fff}
      .rd-dark .rd-head p{color:rgba(255,255,255,.75)}
      .rd-dark .rd-kicker{color:#fff}
      .rd-process{display:grid;grid-template-columns:repeat(5,1fr);gap:18px}
      .rd-step{background:var(--ink-soft);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:28px 22px}
      .rd-step .rd-num{display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;background:var(--red);color:#fff;font-weight:800;font-size:1.05rem;margin-bottom:18px}
      .rd-step h3{margin:0 0 10px;color:#fff;font-size:1.15rem;line-height:1.25;font-weight:800;text-transform:uppercase;letter-spacing:.02em}
      .rd-step p{margin:0;color:rgba(255,255,255,.82);font-size:.96rem;line-height:1.6}
      /* Soft vs pressure */
      .rd-method-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
      .rd-method{background:#fff;border:1px solid #EDEDED;border-radius:18px;padding:32px 28px}
      .rd-method h3{margin:0 0 12px;color:var(--ink);font-size:1.5rem;font-weight:800;text-transform:uppercase;letter-spacing:.02em}
      .rd-method p{margin:0;color:var(--muted2);font-size:1.02rem;line-height:1.65}
      .rd-facts{list-style:none;margin:36px auto 0;padding:0;max-width:760px;display:grid;grid-template-columns:1fr 1fr;gap:14px 28px;text-align:left}
      .rd-facts li{position:relative;padding-left:34px;font-weight:700;color:var(--ink);font-size:1.02rem;line-height:1.5}
      .rd-facts li:before{content:"\2713";position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;background:var(--red);color:#fff;font-size:.8rem;font-weight:800;display:inline-flex;align-items:center;justify-content:center}
      .rd-method-note{max-width:780px;margin:36px auto 0;text-align:center;color:var(--muted2);font-size:1.02rem;line-height:1.65}
      .rd-method-note strong{color:var(--ink)}
      /* Mid-page CTA */
      .rd-mid-cta{background:var(--soft);padding:64px 0;text-align:center}
      .rd-mid-cta h2{margin:0 0 12px;color:var(--ink);font-size:clamp(1.7rem,3vw,2.3rem);font-weight:800;text-transform:uppercase;letter-spacing:.02em}
      .rd-mid-cta p{margin:0 0 28px;color:var(--muted2);font-size:1.05rem}
      /* Cream pro-tip callout */
      .rd-cream{background:var(--cream);border-radius:22px;padding:48px 44px;max-width:860px;margin:0 auto;text-align:center}
      .rd-cream .rd-kicker{margin-bottom:12px}
      .rd-cream h2{margin:0 0 16px;color:var(--ink);font-size:clamp(1.7rem,3vw,2.3rem);font-weight:800;text-transform:uppercase;letter-spacing:.02em}
      .rd-cream p{margin:0;color:#444;font-size:1.08rem;line-height:1.7}
      /* Areas grid */
      .rd-areas{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;max-width:960px;margin:0 auto}
      .rd-area{display:block;background:#fff;border:1px solid #EDEDED;border-radius:999px;padding:16px 20px;text-align:center;color:var(--ink);font-weight:800;font-size:1rem;text-transform:uppercase;letter-spacing:.02em;text-decoration:none}
      .rd-area:hover{border-color:var(--red);color:var(--red)}
      /* FAQ accordion */
      .rd-faq{max-width:820px;margin:0 auto}
      .rd-faq details{border-bottom:1px solid #E5E5E5;padding:6px 0}
      .rd-faq summary{cursor:pointer;list-style:none;padding:18px 0;font-weight:800;font-size:1.12rem;color:var(--ink);line-height:1.4}
      .rd-faq summary::-webkit-details-marker{display:none}
      .rd-faq summary:after{content:"+";float:right;color:var(--red);font-size:1.4rem;line-height:1}
      .rd-faq details[open] summary{color:var(--red)}
      .rd-faq details[open] summary:after{content:"\2212"}
      .rd-faq details p{margin:0 0 20px;color:var(--muted2);font-size:1.02rem;line-height:1.7}
      /* Final CTA */
      .rd-final{background:var(--ink);color:#fff;text-align:center;padding:96px 0}
      .rd-final h2{margin:0;color:#fff;font-size:clamp(2rem,3.6vw,3rem);font-weight:800;text-transform:uppercase;letter-spacing:.02em;line-height:1.1}
      .rd-final p{margin:18px auto 0;max-width:680px;color:rgba(255,255,255,.85);font-size:1.08rem;line-height:1.65}
      .rd-final .rd-cta-row{margin-top:36px}
      .rd-final .rd-lines{margin-top:28px;font-weight:700;color:#fff;font-size:1rem;line-height:1.8}
      .rd-final .rd-lines span{color:rgba(255,255,255,.6);font-weight:600}
      @media(max-width:1080px){.rd-process{grid-template-columns:repeat(3,1fr)}.rd-grid-4{grid-template-columns:repeat(2,1fr)}.rd-areas{grid-template-columns:repeat(2,1fr)}}
      @media(max-width:820px){.rd-section{padding:64px 0}.rd-stat-strip{grid-template-columns:repeat(2,1fr)}.rd-method-grid{grid-template-columns:1fr}.rd-facts{grid-template-columns:1fr}}
      @media(max-width:620px){.rd-hero-card{padding:38px 24px}.rd-photo-row{grid-template-columns:1fr}.rd-photo-row img{height:200px}.rd-grid-4{grid-template-columns:1fr}.rd-process{grid-template-columns:1fr}.rd-areas{grid-template-columns:1fr}.rd-cream{padding:36px 22px}.rd-stat-strip{grid-template-columns:1fr}}
    </style>
    <link rel="preload" href="styles.css?v=20261129-nav-v3" as="style" onload="this.onload=null;this.rel='stylesheet'" />
    <noscript><link rel="stylesheet" href="styles.css?v=20261129-nav-v3" /></noscript>
  </head>
<body id="top">
<header class="site-header">
      <div class="container header-inner">
        <a href="./#top" class="brand" aria-label="Jacksonville Pressure Wash home">
          <div class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 36 L40 14 L66 36" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M22 33 V56 H58 V33" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M30 48 C30 42, 35 38, 40 38 C45 38, 50 42, 50 48" fill="none" stroke="#C2042B" stroke-width="5" stroke-linecap="round"/>
              <path d="M20 52 C30 48, 34 48, 40 52 C46 56, 51 56, 60 52" fill="none" stroke="#C2042B" stroke-width="5" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="brand-text">
            <span class="brand-name">JACKSONVILLE</span>
            <span class="brand-sub">PRESSURE WASH</span>
          </div>
        </a>

        <nav class="main-nav" aria-label="Main navigation">
          <a href="./#top">Home</a>
          
          <details class="nav-dropdown" name="primary-navigation">
            <summary>Pressure Washing</summary>
            <div class="nav-dropdown-menu" aria-label="Pressure Washing">
              <a href="driveway-concrete-cleaning.html">Driveway &amp; Concrete Cleaning</a>
              <a href="pool-deck-cleaning.html">Pool Deck Cleaning</a>
              <a href="sidewalk-patio-cleaning.html">Sidewalk &amp; Patio Cleaning</a>
              <a href="fence-deck-cleaning.html">Fence &amp; Deck Cleaning</a>
              <a href="rust-stain-removal.html">Rust &amp; Stain Removal</a>
            </div>
          </details>
          

          <details class="nav-dropdown" name="primary-navigation">
            <summary>House Washing</summary>
            <div class="nav-dropdown-menu" aria-label="House Washing">
              <a href="house-washing.html">House Washing</a>
              <a href="roof-soft-washing.html">Roof &amp; Soft Washing</a>
              <a href="gutter-cleaning.html">Gutter Cleaning</a>
              <a href="window-cleaning.html">Window Cleaning</a>
              <a href="screen-enclosure-pool-cage-cleaning.html">Screen Enclosure &amp; Pool Cage Cleaning</a>
              <a href="dryer-vent-cleaning.html">Dryer Vent Cleaning</a>
            </div>
          </details>
          

          <details class="nav-dropdown" name="primary-navigation">
            <summary>Paver Sealing</summary>
            <div class="nav-dropdown-menu" aria-label="Paver Sealing">
              <a href="paver-cleaning-sealing.html">Paver Cleaning &amp; Sealing</a>
              <span class="nav-group" style="display:block;padding:12px 10px 4px;font-size:.78rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#0d2f46;opacity:.65">Paver Sealing by Area</span>
              <a href="pressure-washing-jacksonville-beach.html">Jacksonville Beach</a>
              <a href="pressure-washing-atlantic-beach.html">Atlantic Beach</a>
              <a href="pressure-washing-st-johns.html">St. Johns</a>
              <a href="pressure-washing-nocatee.html">Nocatee</a>
            </div>
          </details>
          

          <details class="nav-dropdown" name="primary-navigation">
            <summary>Commercial</summary>
            <div class="nav-dropdown-menu" aria-label="Commercial">
              <a href="commercial-exterior-cleaning.html">Commercial Exterior Cleaning</a>
              <a href="commercial-exterior-cleaning.html">Storefronts, HOAs &amp; Property Managers</a>
              <a href="quote.html">Get a Commercial Quote</a>
            </div>
          </details>
          
          
          <details class="nav-dropdown" name="primary-navigation">
            <summary>Service Areas</summary>
            <div class="nav-dropdown-menu nav-menu-areas" aria-label="Service Areas">
              <a href="service-areas.html">All Service Areas</a>
          <details class="nav-dropdown nav-sub" name="service-areas-sub">
            <summary style="display:block;padding:12px 10px 4px;font-size:.78rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#0d2f46;opacity:.65">Jacksonville Beaches</summary>
            <div class="nav-submenu">
              <a href="pressure-washing-jacksonville-beach.html">Jacksonville Beach</a>
              <a href="pressure-washing-atlantic-beach.html">Atlantic Beach</a>
              <a href="service-areas.html#beaches-ponte-vedra">Neptune Beach</a>
              <a href="service-areas.html#beaches-ponte-vedra">Ponte Vedra</a>
            </div>
          </details>
          <details class="nav-dropdown nav-sub" name="service-areas-sub">
            <summary style="display:block;padding:12px 10px 4px;font-size:.78rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#0d2f46;opacity:.65">St. Johns &amp; Southside</summary>
            <div class="nav-submenu">
              <a href="pressure-washing-st-johns.html">St. Johns</a>
              <a href="pressure-washing-nocatee.html">Nocatee</a>
              <a href="service-areas.html#st-johns-fruit-cove">Fruit Cove</a>
              <a href="service-areas.html#mandarin">Mandarin</a>
              <a href="service-areas.html#southside-baymeadows">Southside &amp; Baymeadows</a>
            </div>
          </details>
          <details class="nav-dropdown nav-sub" name="service-areas-sub">
            <summary style="display:block;padding:12px 10px 4px;font-size:.78rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#0d2f46;opacity:.65">Central Jacksonville</summary>
            <div class="nav-submenu">
              <a href="service-areas.html#jacksonville">Jacksonville</a>
              <a href="service-areas.html#jacksonville">San Marco</a>
              <a href="service-areas.html#riverside-avondale">Riverside &amp; Avondale</a>
            </div>
          </details>
              <a href="pressure-washing-st-augustine.html">St. Augustine</a>
              <a href="pressure-washing-orange-park.html">Orange Park</a>
            </div>
          </details>
          
          <details class="nav-dropdown" name="primary-navigation">
            <summary>About Us</summary>
            <div class="nav-dropdown-menu" aria-label="About Us">
              <a href="./#about">About Us</a>
              <a href="./#faq">FAQs</a>
              <a href="blog/index.html">Blog</a>
              <a href="quote.html">Get a Quote</a>
            </div>
          </details>
          <a href="./#contact">Contact</a>
        </nav>

        <a href="tel:+18772705905" class="phone-cta">Call 877-270-5905</a>
      </div>
    </header>
<main>
<section id="soft-washing" class="service-hero">
        <div class="service-hero-image" aria-hidden="true"></div>
        <div class="service-hero-overlay" aria-hidden="true"></div>
        <div class="container service-hero-inner">
          <div class="rd-hero-card">
            <p class="rd-kicker">Jacksonville, FL Exterior Cleaning</p>
            <h1>Soft Washing Jacksonville, FL</h1>
            <p class="rd-sub">Low pressure and the right cleaning solution for siding, stucco, shingle roofs and screens &mdash; clean without beating up the surface.</p>
            <div class="rd-cta-row">
              <a href="quote.html" class="rd-btn rd-btn-white">Get a Free Quote</a>
              <a href="tel:+18772705905" class="rd-btn rd-btn-dark">Call 877-270-5905</a>
            </div>
            <p class="rd-trust">7-Day Satisfaction Check</p>
          </div>
        </div>
      </section>

      <div class="container rd-crumb"><a href="./#top">Home</a> / <span>Soft Washing Jacksonville</span></div>

      <section class="rd-section">
        <div class="container">
          <div class="rd-intro">
            <p class="rd-kicker">Low-Pressure Exterior Cleaning</p>
            <h2 class="rd-h2">Clean Siding and Roofs Without High Pressure</h2>
            <p>Not every surface on a Jacksonville home can take a pressure washer. Vinyl siding can crack or let water in behind the panels, stucco and paint can chip, and asphalt shingles lose the granules that protect them. That is where soft washing comes in: the cleaning solution does the work, and the water pressure stays low, closer to a garden hose than a pressure wand.</p>
            <p>Jacksonville Pressure Wash uses this method for <a href="house-washing.html" style="color:var(--red);font-weight:700;text-decoration:underline">house washing</a>, <a href="roof-soft-washing.html" style="color:var(--red);font-weight:700;text-decoration:underline">roof cleaning</a>, screen enclosures, fences, fascia and soffits across Jacksonville. The mix is matched to the surface and the growth on it, given time to work, then rinsed off. The result is a surface that is actually clean &mdash; algae and mildew killed at the root, not just knocked flat for a few weeks.</p>
          </div>
          <div class="rd-photo-row">
            <img src="assets/images/service-heroes/house-washing.jpg" alt="Clean house siding after soft washing in Jacksonville, FL" loading="lazy" width="1200" height="800" />
            <img src="assets/images/service-heroes/roof-soft-washing.jpg" alt="Clean shingle roof after a soft wash in Jacksonville, FL" loading="lazy" width="1200" height="800" />
            <img src="assets/images/service-heroes/screen-enclosure.jpg" alt="Clean screen enclosure after gentle washing in Jacksonville, FL" loading="lazy" width="1200" height="800" />
          </div>
          <div class="rd-stat-strip">
            <div class="rd-stat"><strong>Free Estimates</strong><span>No cost to find out what your wash will take.</span></div>
            <div class="rd-stat"><strong>7-Day Satisfaction Check</strong><span>A spot left behind? We re-clean it free within 7 days.</span></div>
            <div class="rd-stat"><strong>Jacksonville, FL</strong><span>Serving homes and businesses in Jacksonville.</span></div>
            <div class="rd-stat"><strong>Mon&ndash;Fri 9:00 AM&ndash;4:00 PM ET</strong><span>Weekday hours, Jacksonville time.</span></div>
          </div>
        </div>
      </section>

      <section class="rd-section rd-section-alt">
        <div class="container">
          <div class="rd-head">
            <p class="rd-kicker">What&rsquo;s Growing on Your Home?</p>
            <h2>Know the Growth Before You Wash It</h2>
            <p>Jacksonville&rsquo;s humidity, shade and long warm season feed growth on walls and roofs all year. Here is what we see most, and how a soft wash treatment deals with each one.</p>
          </div>
          <div class="rd-grid-4">
            <article class="rd-card"><span class="rd-num">01</span><h3>Green Algae Film</h3><p>The green film on shaded north walls is algae living on moisture and pollen. The cleaning solution kills it so it releases from the siding and rinses away, instead of smearing under a pressure wand.</p></article>
            <article class="rd-card"><span class="rd-num">02</span><h3>Black Roof Streaks</h3><p>Dark streaks running down shingles are usually Gloeocapsa magma, a bacteria that feeds on the limestone filler in asphalt shingles. Soft washing is the method shingle makers recommend for it &mdash; high pressure strips granules and shortens roof life.</p></article>
            <article class="rd-card"><span class="rd-num">03</span><h3>Mildew Spots</h3><p>Black and grey spots under eaves, on soffits and around screens are mildew where damp air sits. A treated rinse loosens the spots so they wash off without scrubbing the finish.</p></article>
            <article class="rd-card"><span class="rd-num">04</span><h3>Oxidation and Pollen</h3><p>Sun-baked vinyl and paint develop a chalky oxidation layer that traps pollen and dirt. We check for heavy oxidation first, because it changes how the surface should be washed and what result to expect.</p></article>
          </div>
        </div>
      </section>

      <section class="rd-section">
        <div class="container">
          <div class="rd-head">
            <p class="rd-kicker">Surfaces We Soft Wash</p>
            <h2>What This Method Cleans</h2>
            <p>One method, matched surface by surface. Here is where low pressure and cleaning solution earn their keep around a Jacksonville home.</p>
          </div>
          <div class="rd-grid-auto">
            <article class="rd-card"><span class="rd-num">01</span><h3>Vinyl Siding</h3><p>Algae, mildew and pollen build up on vinyl, especially on shaded walls. A soft wash removes the growth without forcing water behind the panels or cracking brittle siding. See our <a href="house-washing.html" style="color:var(--red);font-weight:700;text-decoration:underline">house washing service</a> for the full wall-by-wall routine.</p></article>
            <article class="rd-card"><span class="rd-num">02</span><h3>Stucco and Painted Exteriors</h3><p>Stucco is porous and paint can lift under a hard jet. The solution pulls dirt and growth out of the texture while the rinse stays gentle, so the finish you paid for stays on the wall.</p></article>
            <article class="rd-card"><span class="rd-num">03</span><h3>Asphalt Shingle Roofs</h3><p>Black streaks, algae and moss hold moisture against shingles. Our <a href="roof-soft-washing.html" style="color:var(--red);font-weight:700;text-decoration:underline">roof soft washing</a> treats the growth and rinses at low pressure, protecting the granules that shield the roof from Florida sun.</p></article>
            <article class="rd-card"><span class="rd-num">04</span><h3>Screen Enclosures and Pool Cages</h3><p>Screens tear and frames bend under pressure. A gentle wash clears algae, pollen and cobwebs from the mesh and aluminium without pushing the panels out of shape. Details are on our <a href="screen-enclosure-pool-cage-cleaning.html" style="color:var(--red);font-weight:700;text-decoration:underline">screen enclosure cleaning</a> page.</p></article>
            <article class="rd-card"><span class="rd-num">05</span><h3>Fences</h3><p>Vinyl and painted wood fences collect green algae along the shaded side. Low pressure cleans the boards and posts without splintering wood or leaving wand marks in the finish.</p></article>
            <article class="rd-card"><span class="rd-num">06</span><h3>Fascia, Soffits and Trim</h3><p>The trim under the roof edge collects mildew, cobwebs and wasp marks. We wash fascia and soffits as part of the house, and pair well with <a href="gutter-cleaning.html" style="color:var(--red);font-weight:700;text-decoration:underline">gutter cleaning</a> and <a href="window-cleaning.html" style="color:var(--red);font-weight:700;text-decoration:underline">window cleaning</a> on the same visit.</p></article>
          </div>
        </div>
      </section>

      <section class="rd-section rd-dark">
        <div class="container">
          <div class="rd-head">
            <p class="rd-kicker">Our Process</p>
            <h2>How a Soft Wash Job Runs</h2>
            <p>Five steps, every time. The solution does the heavy lifting, so nothing on your home has to take a beating.</p>
          </div>
          <div class="rd-process">
            <article class="rd-step"><span class="rd-num">1</span><h3>Inspect the Surfaces</h3><p>We look at the siding, roof, screens and trim first &mdash; material, condition, oxidation, loose paint and the type of growth &mdash; so the mix and method fit what is actually there.</p></article>
            <article class="rd-step"><span class="rd-num">2</span><h3>Prepare and Protect</h3><p>Plants near the walls are pre-wet, delicate ones are covered, and furniture and outdoor electronics are moved or covered before any solution is mixed.</p></article>
            <article class="rd-step"><span class="rd-num">3</span><h3>Apply the Cleaning Solution</h3><p>A sodium hypochlorite mix with surfactant is applied at low pressure. The surfactant helps it cling to vertical surfaces instead of running straight off, so it can work evenly.</p></article>
            <article class="rd-step"><span class="rd-num">4</span><h3>Dwell, Then Rinse</h3><p>The solution sits for a short dwell time while it kills algae and mildew at the root. Then we rinse at low pressure, working top to bottom, and touch up any stubborn spots.</p></article>
            <article class="rd-step"><span class="rd-num">5</span><h3>Final Rinse and Walk-Through</h3><p>Plants and the lawn get a final plain-water rinse, furniture goes back where it was, and we look over the finished surfaces with you before we leave.</p></article>
          </div>
        </div>
      </section>

      <section class="rd-section rd-section-alt">
        <div class="container">
          <div class="rd-head">
            <p class="rd-kicker">The Right Method Matters</p>
            <h2>Soft Washing vs. High-Pressure Washing</h2>
          </div>
          <div class="rd-method-grid">
            <div class="rd-method"><h3>Solution First, Low Pressure</h3><p>Low water pressure plus a cleaning solution mixed for the surface. The chemistry kills algae, mildew and bacteria during the dwell time, and the rinse only has to carry the dead growth away. This is the method for siding, stucco, paint, shingles, screens and fences &mdash; surfaces that high pressure can crack, strip or force water into.</p></div>
            <div class="rd-method"><h3>Pressure Washing: Force First</h3><p>High water pressure, sometimes with a surface cleaner, blasts dirt and stains off hard surfaces. It is the right tool for <a href="driveway-concrete-cleaning.html" style="color:var(--red);font-weight:700;text-decoration:underline">concrete driveways</a>, sidewalks and pavers, where the surface is tough and the stains are ground in. On a roof or vinyl wall, that same force does damage.</p></div>
          </div>
          <ul class="rd-facts">
            <li>Low pressure, like a garden hose</li>
            <li>Kills algae and mildew at the root</li>
            <li>Results that stay clean longer</li>
            <li>No water forced behind siding</li>
            <li>Shingle granules left where they belong</li>
          </ul>
          <p class="rd-method-note"><strong>Which method does your home need?</strong> Most Jacksonville homes need both, on different surfaces: the gentle method up top and on the walls, pressure washing down on the concrete. Tell us what looks dirty and we will match the method to each surface &mdash; more pressure is not automatically better cleaning.</p>
        </div>
      </section>

      <section class="rd-section">
        <div class="container">
          <div class="rd-head">
            <p class="rd-kicker">Your Lawn &amp; Property</p>
            <h2>We Protect Your Lawn, Plants &amp; Outdoor Furniture</h2>
            <p>A soft wash uses cleaning solution right next to flower beds, lawn, patio furniture and outdoor electronics. Protecting them is part of the job, not an extra, and the routine is the same on every visit.</p>
          </div>
          <ul class="rd-facts">
            <li>Plants and grass near the work area are rinsed with plain water before we start, so solution never lands on dry foliage.</li>
            <li>Delicate plants are covered before mixing begins &mdash; point out anything you are worried about and we will cover it.</li>
            <li>Runoff is controlled and diluted as we work, so solution does not pool on the lawn or sit in the beds.</li>
            <li>Everything is rinsed during the job and again at the end, with extra rinsing on hot Jacksonville afternoons when solution dries faster.</li>
            <li>The mix is measured for the surface &mdash; strong enough to kill growth, no stronger than the job needs.</li>
            <li>Patio furniture is moved out of the way and put back where it was, and outdoor electronics such as ring cameras and doorbells are covered before cleaning starts.</li>
          </ul>
          <p class="rd-method-note">Worried about your grass? Read <a href="blog/will-pressure-washing-kill-grass.html" style="color:var(--red);font-weight:700;text-decoration:underline">how we protect your lawn and plants</a> on every job.</p>
        </div>
      </section>

      <div class="rd-mid-cta">
        <div class="container">
          <h2>Green Walls or a Streaked Roof?</h2>
          <p>Get a free quote for your Jacksonville home.</p>
          <div class="rd-cta-row">
            <a href="quote.html" class="rd-btn rd-btn-red">Get a Free Quote</a>
            <a href="tel:+18772705905" class="rd-btn rd-btn-outline-dark">Call 877-270-5905</a>
          </div>
        </div>
      </div>

      <section class="rd-section">
        <div class="container">
          <div class="rd-cream">
            <p class="rd-kicker">Good to Know</p>
            <h2>Why the Green Comes Back Slower</h2>
            <p>Pressure alone shears the top off algae and leaves the roots in the pores of the siding or shingle, so the green film is back within a season. A soft wash treatment kills the growth through, which is why a treated wall or roof usually stays clean noticeably longer. Shade, overhanging trees and sprinkler overspray still feed regrowth, so the shadiest wall of the house will always be the first to show it again.</p>
          </div>
        </div>
      </section>

      <section class="rd-section">
        <div class="container">
          <div class="rd-head">
            <p class="rd-kicker">One Visit, Several Surfaces</p>
            <h2>Soft Washing as Part of a Whole-Home Clean</h2>
            <p>Most customers pair the walls or roof with the surfaces around them. One visit can cover the lot, with the method matched to each material.</p>
          </div>
          <div class="rd-grid-auto">
            <article class="rd-card"><span class="rd-num">01</span><h3>House and Roof Together</h3><p>Black roof streaks and green siding usually arrive together. Washing both in one visit means one setup, one protection routine, and a home that looks even from the street.</p></article>
            <article class="rd-card"><span class="rd-num">02</span><h3>Windows and Gutters</h3><p>Solution and rinse water spot the glass, so <a href="window-cleaning.html" style="color:var(--red);font-weight:700;text-decoration:underline">window cleaning</a> after the wash leaves everything clear. <a href="gutter-cleaning.html" style="color:var(--red);font-weight:700;text-decoration:underline">Gutter cleaning</a> clears the debris that keeps fascia damp and mildewed.</p></article>
            <article class="rd-card"><span class="rd-num">03</span><h3>Screens, Fences and Lanai</h3><p>Pool cages, screen enclosures and fences share the same algae and pollen. A gentle wash over all of them freshens the whole outdoor living area at once.</p></article>
            <article class="rd-card"><span class="rd-num">04</span><h3>Before Painting or Listing</h3><p>Paint sticks better to a clean wall, and buyers notice a streaked roof first. A soft wash before painting or listing photographs is a simple way to present the home at its best.</p></article>
          </div>
        </div>
      </section>

      <section class="rd-section rd-section-alt">
        <div class="container">
          <div class="rd-head">
            <p class="rd-kicker">Where We Work</p>
            <h2>Soft Washing Across Jacksonville</h2>
            <p>We soft wash homes across Jacksonville and nearby communities, from shaded Riverside streets to the beaches. Find your area below.</p>
          </div>
          <div class="rd-areas">
            <a class="rd-area" href="service-areas.html#jacksonville">San Marco</a>
            <a class="rd-area" href="service-areas.html#riverside-avondale">Riverside / Avondale</a>
            <a class="rd-area" href="service-areas.html#southside-baymeadows">Southside / Baymeadows</a>
            <a class="rd-area" href="service-areas.html#mandarin">Mandarin</a>
            <a class="rd-area" href="service-areas.html#st-johns-fruit-cove">St Johns / Fruit Cove</a>
            <a class="rd-area" href="service-areas.html#nocatee-bartram-springs">Nocatee / Bartram Springs</a>
            <a class="rd-area" href="service-areas.html#beaches-ponte-vedra">Jacksonville Beaches / Ponte Vedra</a>
            <a class="rd-area" href="service-areas.html#st-augustine">St Augustine</a>
          </div>
        </div>
      </section>

      <section class="rd-section rd-section-alt">
        <div class="container">
          <div class="rd-head">
            <p class="rd-kicker">Before We Arrive</p>
            <h2>What to Do Before a Soft Wash</h2>
            <p>A few small steps before we arrive help the job go smoothly and keep everything around the house safe.</p>
          </div>
          <ul class="rd-facts">
            <li>Move outdoor furniture, planters and loose items a few feet from the walls being washed.</li>
            <li>Keep exterior doors and windows closed while cleaning is underway.</li>
            <li>Bring in or cover pet bowls, toys and anything you do not want rinsed.</li>
            <li>Point out delicate plants, outdoor electronics, loose siding or peeling paint before we start.</li>
            <li>Make sure an outdoor tap is reachable &mdash; we bring the rest.</li>
          </ul>
        </div>
      </section>

      <section class="rd-section">
        <div class="container">
          <div class="rd-head">
            <p class="rd-kicker">Soft Washing FAQs</p>
            <h2>Common Questions</h2>
          </div>
          <div class="rd-faq">
            <details open><summary>What is soft washing?</summary><p>Soft washing cleans exterior surfaces with low water pressure and a cleaning solution instead of force. The solution loosens algae, mildew and grime during a short dwell time, then everything is rinsed away gently.</p></details>
            <details><summary>How is soft washing different from pressure washing?</summary><p>Pressure washing relies on high water pressure, which suits concrete driveways and sidewalks. Soft washing relies on the cleaning solution and low pressure, which is safer for siding, stucco, painted surfaces, shingle roofs and screens.</p></details>
            <details><summary>What surfaces can be soft washed?</summary><p>Vinyl siding, stucco, painted exteriors, asphalt shingle roofs, screen enclosures, fences, fascia and soffits are common soft wash surfaces. We check the material and its condition first, then choose the mix and method.</p></details>
            <details><summary>Can soft washing remove black streaks from a roof?</summary><p>Yes. The black streaks on many Jacksonville roofs are a bacteria called Gloeocapsa magma that feeds on shingle filler. A soft wash treatment kills that growth so the streaks rinse away without blasting the shingles.</p></details>
            <details><summary>Will the cleaning solution hurt my plants or lawn?</summary><p>Cleaning solution can burn foliage if it sits on leaves or pools on grass, so we pre-wet plants, cover delicate ones, control runoff, and rinse during and after the job. In hot weather we take extra care and rinse more often.</p></details>
            <details><summary>Does soft washing use bleach?</summary><p>The main ingredient in most soft wash mixes is sodium hypochlorite, the same active ingredient as household bleach, diluted to the right strength for the surface. A surfactant helps it cling and work evenly instead of running straight off.</p></details>
            <details><summary>How long do soft washing results last?</summary><p>Because the treatment kills algae and mildew at the root instead of only knocking the top layer off, surfaces usually stay clean longer than with water pressure alone. Shade, trees and moisture still affect how fast growth returns.</p></details>
            <details><summary>Can soft washing damage siding or paint?</summary><p>Used at the right strength, soft washing is gentler than high pressure and avoids forcing water behind siding or stripping paint. We still check for oxidation, loose paint and damaged areas first and adjust the approach.</p></details>
            <details><summary>Do I need to be home during the soft wash?</summary><p>Not necessarily. We need access to the surfaces being cleaned and an outdoor water supply. Keep doors and windows closed, and tell us about delicate plants, outdoor electronics or anything you want covered.</p></details>
            <details><summary>What are your working hours and guarantee?</summary><p>Working hours are Monday to Friday, 9:00 AM to 4:00 PM Eastern Time. Every job includes our 7-Day Satisfaction Check: if a spot remains within 7 days, tell us and we will re-clean that spot free.</p></details>
          </div>
        </div>
      </section>

      <section class="rd-section">
        <div class="container">
          <div class="rd-head">
            <p class="rd-kicker">More Exterior Cleaning</p>
            <h2>Explore More Services</h2>
            <p>One visit can cover more than the walls and roof. See our other Jacksonville cleaning services.</p>
          </div>
          <div class="rd-areas">
            <a class="rd-area" href="house-washing.html">House Washing</a>
            <a class="rd-area" href="roof-soft-washing.html">Roof &amp; Soft Washing</a>
            <a class="rd-area" href="driveway-concrete-cleaning.html">Driveway &amp; Concrete</a>
            <a class="rd-area" href="sidewalk-patio-cleaning.html">Sidewalk &amp; Patio</a>
            <a class="rd-area" href="fence-deck-cleaning.html">Fence &amp; Deck</a>
            <a class="rd-area" href="paver-cleaning-sealing.html">Paver Cleaning &amp; Sealing</a>
            <a class="rd-area" href="window-cleaning.html">Window Cleaning</a>
            <a class="rd-area" href="gutter-cleaning.html">Gutter Cleaning</a>
            <a class="rd-area" href="pool-deck-cleaning.html">Pool Deck Cleaning</a>
            <a class="rd-area" href="screen-enclosure-pool-cage-cleaning.html">Screen Enclosure &amp; Pool Cage</a>
            <a class="rd-area" href="dryer-vent-cleaning.html">Dryer Vent Cleaning</a>
            <a class="rd-area" href="commercial-exterior-cleaning.html">Commercial Cleaning</a>
          </div>
        </div>
      </section>

      <section class="rd-final">
        <div class="container">
          <h2>Get a Soft Washing Quote in Jacksonville, FL</h2>
          <p>Tell us which surfaces look green, streaked or dull, and we will check the material and the right mix for each one. Free estimates, Monday to Friday, 9:00 AM to 4:00 PM Eastern Time.</p>
          <div class="rd-cta-row">
            <a href="quote.html" class="rd-btn rd-btn-red">Get a Free Quote</a>
            <a href="tel:+18772705905" class="rd-btn rd-btn-outline">Call 877-270-5905</a>
          </div>
          <p class="rd-trust">7-Day Satisfaction Check: if a spot remains within 7 days, we re-clean that spot free.</p>
        </div>
      </section>
</main>
        <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://flpressurewashingjacksonville.com/#business",
      "name": "Jacksonville Pressure Wash",
      "description": "Soft washing in Jacksonville, FL for siding, stucco, shingle roofs and screens. Low pressure plus cleaning solution, with our 7-Day Satisfaction Check.",
      "url": "https://flpressurewashingjacksonville.com/soft-washing.html",
      "telephone": "+18772705905",
      "email": "info@flpressurewashingjacksonville.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Jacksonville",
        "addressRegion": "FL",
        "addressCountry": "US"
      },
      "openingHours": "Mo-Fr 09:00-16:00",
      "areaServed": "Jacksonville, FL"
    },
    {
      "@type": "Service",
      "@id": "https://flpressurewashingjacksonville.com/soft-washing.html#service",
      "name": "Soft Washing Jacksonville, FL",
      "serviceType": "Soft Washing",
      "description": "Soft washing in Jacksonville, FL for siding, stucco, shingle roofs and screens. Low pressure plus cleaning solution, with our 7-Day Satisfaction Check.",
      "url": "https://flpressurewashingjacksonville.com/soft-washing.html",
      "provider": {
        "@id": "https://flpressurewashingjacksonville.com/#business"
      },
      "areaServed": {
        "@type": "City",
        "name": "Jacksonville",
        "containedInPlace": {
          "@type": "State",
          "name": "Florida"
        }
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://flpressurewashingjacksonville.com/soft-washing.html#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is soft washing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Soft washing cleans exterior surfaces with low water pressure and a cleaning solution instead of force. The solution loosens algae, mildew and grime during a short dwell time, then everything is rinsed away gently."
          }
        },
        {
          "@type": "Question",
          "name": "How is soft washing different from pressure washing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pressure washing relies on high water pressure, which suits concrete driveways and sidewalks. Soft washing relies on the cleaning solution and low pressure, which is safer for siding, stucco, painted surfaces, shingle roofs and screens."
          }
        },
        {
          "@type": "Question",
          "name": "What surfaces can be soft washed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Vinyl siding, stucco, painted exteriors, asphalt shingle roofs, screen enclosures, fences, fascia and soffits are common soft wash surfaces. We check the material and its condition first, then choose the mix and method."
          }
        },
        {
          "@type": "Question",
          "name": "Can soft washing remove black streaks from a roof?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The black streaks on many Jacksonville roofs are a bacteria called Gloeocapsa magma that feeds on shingle filler. A soft wash treatment kills that growth so the streaks rinse away without blasting the shingles."
          }
        },
        {
          "@type": "Question",
          "name": "Will the cleaning solution hurt my plants or lawn?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cleaning solution can burn foliage if it sits on leaves or pools on grass, so we pre-wet plants, cover delicate ones, control runoff, and rinse during and after the job. In hot weather we take extra care and rinse more often."
          }
        },
        {
          "@type": "Question",
          "name": "Does soft washing use bleach?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The main ingredient in most soft wash mixes is sodium hypochlorite, the same active ingredient as household bleach, diluted to the right strength for the surface. A surfactant helps it cling and work evenly instead of running straight off."
          }
        },
        {
          "@type": "Question",
          "name": "How long do soft washing results last?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Because the treatment kills algae and mildew at the root instead of only knocking the top layer off, surfaces usually stay clean longer than with water pressure alone. Shade, trees and moisture still affect how fast growth returns."
          }
        },
        {
          "@type": "Question",
          "name": "Can soft washing damage siding or paint?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Used at the right strength, soft washing is gentler than high pressure and avoids forcing water behind siding or stripping paint. We still check for oxidation, loose paint and damaged areas first and adjust the approach."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to be home during the soft wash?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily. We need access to the surfaces being cleaned and an outdoor water supply. Keep doors and windows closed, and tell us about delicate plants, outdoor electronics or anything you want covered."
          }
        },
        {
          "@type": "Question",
          "name": "What are your working hours and guarantee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Working hours are Monday to Friday, 9:00 AM to 4:00 PM Eastern Time. Every job includes our 7-Day Satisfaction Check: if a spot remains within 7 days, tell us and we will re-clean that spot free."
          }
        }
      ]
    }
  ]
}
    </script>
<footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <a href="./#top" class="brand footer-logo" aria-label="Jacksonville Pressure Wash home">
            <div class="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 36 L40 14 L66 36" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M22 33 V56 H58 V33" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 48 C30 42, 35 38, 40 38 C45 38, 50 42, 50 48" fill="none" stroke="#C2042B" stroke-width="5" stroke-linecap="round"/>
                <path d="M20 52 C30 48, 34 48, 40 52 C46 56, 51 56, 60 52" fill="none" stroke="#C2042B" stroke-width="5" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="brand-text">
              <span class="brand-name">JACKSONVILLE</span>
              <span class="brand-sub">PRESSURE WASH</span>
            </div>
          </a>
        </div>

        <div class="footer-column">
          <h3>Explore</h3>
          <div class="footer-links">
            <a href="./#top">Home</a>
            <a href="./#services">Services</a>
            <a href="service-areas.html">Service Areas</a>
            <a href="./#about">About Us</a>
            <a href="./#contact">Contact</a>
            <a href="privacy-policy.html">Privacy Policy</a>
          </div>
        </div>

        <div class="footer-column footer-contact">
          <h3>Get In Touch</h3>
          <a href="tel:+18772705905">877-270-5905</a>
          <a href="mailto:info@flpressurewashingjacksonville.com">info@flpressurewashingjacksonville.com</a>
          <span>Jacksonville, Florida</span>
          <span>Monday-Friday, 9:00 AM-4:00 PM ET</span>
          <div class="footer-social">
            <a href="https://www.facebook.com/profile.php?id=61596669957605" target="_blank" rel="noopener" aria-label="Facebook">Facebook</a>
            <a href="https://www.instagram.com/jacksonvillepressurewash/" target="_blank" rel="noopener" aria-label="Instagram">Instagram</a>
          </div>
        </div>
      </div>

      <div class="container footer-bottom">
        <p>&copy; 2026 Jacksonville Pressure Wash. All rights reserved.</p>
      </div>
    </footer>
</body>
</html>
```

---

## Live check (Muse karegi, Nazia ko kuch nahi karna)

- https://flpressurewashingjacksonville.com/soft-washing.html khulta hai, title "Soft Washing Jacksonville, FL | Jacksonville Pressure Wash" hai.
- Phone har jagah 877-270-5905 hai, purana number kahin nahi.
- Sitemap mein 30 URLs hain, nayi entry ki lastmod 2026-12-10 hai.
- Homepage, house-washing.html aur roof-soft-washing.html se naye page ke links kaam karte hain.
- Instruction file website par public nahi khulti.
