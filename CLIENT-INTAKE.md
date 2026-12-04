# Client intake — new gym website

Collect this before rebranding the site. One short call plus a shared folder is
usually enough. Anything missing can stay as a clearly marked placeholder, but
the site should not go live with demo contact details.

## 1. Business basics

- [ ] Legal business name and the name customers know
- [ ] Tagline (or approve the one we write)
- [ ] City and neighbourhood
- [ ] Year opened, owner/manager name
- [ ] Primary decision maker and their WhatsApp/email
- [ ] Domain name (existing or to buy)
- [ ] Google Business Profile link (if it exists)
- [ ] Instagram / Facebook / YouTube links
- [ ] Any registration, GST or legal text that must appear in the footer

## 2. Brand

- [ ] Logo file (SVG preferred, otherwise high-resolution PNG with transparency)
- [ ] Brand colours, or approve the default near-black + accent
- [ ] Font preferences, or approve Anton + Inter
- [ ] 2–3 gyms/websites they like, and what they like about them
- [ ] Words they want used and words they never want used

If no logo is supplied, the header uses the gym name in the display font. Keep
`logo` empty in config so it falls back to text.

## 3. Contact and location

- [ ] Public phone number (the number that should receive calls)
- [ ] WhatsApp number in international format, digits only
      (e.g. `919876543210` — this is what `wa.me` needs)
- [ ] Public email address
- [ ] Full address exactly as it should appear
- [ ] Google Maps embed URL or exact map pin
- [ ] Parking / metro / landmark notes for the FAQ
- [ ] Staffed hours for weekdays, Saturday, Sunday and holidays
- [ ] Preferred reply time for WhatsApp enquiries

Test the phone and WhatsApp numbers from a second device before launch.

## 4. Offers

### Programs (max 4)

For each: name, one sentence, one landscape photo.

- [ ] Program 1
- [ ] Program 2
- [ ] Program 3
- [ ] Program 4

### Membership plans (max 3)

For each: plan name, price in whole INR, duration, up to four features, and
whether it should be highlighted.

- [ ] Plan 1
- [ ] Plan 2
- [ ] Plan 3
- [ ] Joining fee, cancellation policy and freeze policy (for the FAQ)

### Trainers (max 3)

For each: name, role/speciality, portrait photo, and permission to publish.

- [ ] Trainer 1
- [ ] Trainer 2
- [ ] Trainer 3

### Gallery (max 6)

- [ ] Six landscape photos of the actual gym (not stock)
- [ ] Confirmation that no member's face appears without permission

## 5. Photos and permissions

Ask for originals, not screenshots from Instagram. Recommended:

| Use        | Size / shape     | Format            |
| ---------- | ---------------- | ----------------- |
| Hero       | 1800 × 1050 (or larger, same 12:7) | JPEG/WebP, < 200 KB |
| Programs   | 1200 × 900 landscape  | JPEG/WebP, < 200 KB |
| Gallery    | 1200 × 900 landscape  | JPEG/WebP, < 200 KB |
| Trainers   | 900 × 1200 portrait   | JPEG/WebP, < 200 KB |
| Logo       | SVG or 2× PNG         | transparent       |

- [ ] Written confirmation that the gym owns or has permission to use every
      photo, logo and graphic supplied
- [ ] Permission from any trainer or member who is recognisable
- [ ] Photographer credit requirements (if any)
- [ ] Confirmation that stock photos may be replaced before launch
- [ ] List of files supplied, with source links if they came from a stock site

Do not publish photos from a previous gym, a franchise template, or a Google
Images search. If a photo's origin is unclear, replace it.

## 6. Testimonials (real client only)

- [ ] 3–6 short quotes, ideally 1–3 sentences each
- [ ] Member first name + last initial, or "Member since 2024"
- [ ] Written permission to publish the quote and name
- [ ] Permission to lightly edit for spelling/length (keep the meaning)
- [ ] Confirmation that the quote is from a real member

Demo testimonials in `config/site.ts` are fictional and marked `sample: true`.
They disappear when `demoMode` is false. Never remove the `sample` flag to make a
fake quote look real.

### Testimonial permission wording

> I give [Gym name] permission to use the quote below, my first name and last
> initial, and my membership start year on its website and social media. I
> understand I can ask for it to be removed at any time.
>
> Quote: ______________________________________________
>
> Name: ____________________  Date: ____________
>
> Signature / WhatsApp confirmation: ____________________

## 7. FAQ (max 5)

Pick the five questions the front desk answers most often. Good candidates:

- [ ] Do I need experience?
- [ ] What should I bring / wear?
- [ ] Can I freeze or cancel?
- [ ] Do you offer day passes or trials?
- [ ] Is parking available?
- [ ] Are there showers/lockers?
- [ ] Is the gym women-only at certain times?
- [ ] Do you have personal training?

## 8. Free guide PDF

- [ ] Approve the guide title (default: "The First Four Weeks")
- [ ] Confirm the gym name, accent colour, phone and email that should appear
- [ ] Confirm the guide may be downloaded without a sign-up
- [ ] Confirm the medical disclaimer stays in place

The training content lives in `content/guide.ts` and is intentionally general.
It contains no diet, calorie or supplement advice. A qualified coach should
review any changes.

## 9. Legal and privacy

- [ ] Privacy note: the site has no analytics, cookies or database. The trial
      form opens WhatsApp and stores nothing. Confirm this matches the client's
      expectations.
- [ ] Membership terms, refund/cancellation policy and any required business
      details for the footer
- [ ] Consent to publish testimonials and member photos
- [ ] Medical disclaimer approval for the PDF
- [ ] Any local advertising or health-claim rules the copy must follow

## 10. Hosting and handover

- [ ] Domain registrar and DNS access (or who will manage it)
- [ ] Hosting preference: Vercel, Netlify, Cloudflare Pages or existing host
- [ ] Who owns the GitHub repository after handover
- [ ] Business email for form/link testing
- [ ] Google Analytics/Search Console: only if requested; not included by default
- [ ] Preferred launch date
- [ ] Who signs off the final site

## 11. Final sign-off

- [ ] Name, tagline, city, address and hours checked on a phone
- [ ] Every phone number and WhatsApp link tested
- [ ] Plans/prices confirmed in writing
- [ ] Photos and testimonials cleared for use
- [ ] PDF downloaded and opened on a phone
- [ ] Footer legal text approved
- [ ] `demoMode` set to `false` only after all demo content is replaced
- [ ] Client has the repo/config handover notes and knows how to request changes

## What not to send

- Passwords in chat or email — use a password manager or a temporary share.
- Other people's photos without permission.
- Fake reviews, invented member numbers or unverifiable claims ("#1 gym in
  India", "guaranteed 10 kg in 30 days").
- Medical, diet or supplement promises.
