# Credits and licences

## Photography

All photos are stored locally in `public/images/` and were downloaded from
[Unsplash](https://unsplash.com) under the
[Unsplash License](https://unsplash.com/license) (free to use, including
commercially, no attribution required). They were cropped and dark-graded for
this demo. The links below point to the exact Unsplash CDN assets used.

| Local file | Subject | Source |
| ---------- | ------- | ------ |
| `hero.jpg` | Barbell training / gym atmosphere | <https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5> |
| `program-strength.jpg` | Deadlift | <https://images.unsplash.com/photo-1517836357463-d25dfeac3438> |
| `program-conditioning.jpg` | Conditioning / coaching | <https://images.unsplash.com/photo-1599058917212-d750089bc07e> |
| `program-boxing.jpg` | Boxing training | <https://images.unsplash.com/photo-1549719386-74dfcbf7dbed> |
| `program-mobility.jpg` | Yoga / mobility | <https://images.unsplash.com/photo-1544367567-0f2fcb009e0b> |
| `trainer-arjun.jpg` | Trainer portrait | <https://images.unsplash.com/photo-1611672585731-fa10603fb9e0> |
| `trainer-rhea.jpg` | Trainer portrait | <https://images.unsplash.com/photo-1548690312-e3b507d8c110> |
| `trainer-nikhil.jpg` | Trainer portrait | <https://images.unsplash.com/photo-1549476464-37392f717541> |
| `gallery-1.jpg` | Gym interior | <https://images.unsplash.com/photo-1571902943202-507ec2618e8f> |
| `gallery-2.jpg` | Gym floor | <https://images.unsplash.com/photo-1534438327276-14e5300c3a48> |
| `gallery-3.jpg` | Boxing gloves | <https://images.unsplash.com/photo-1567013127542-490d757e51fc> |
| `gallery-4.jpg` | Group class | <https://images.unsplash.com/photo-1518310383802-640c2de311b2> |
| `gallery-5.jpg` | Kettlebells | <https://images.unsplash.com/photo-1532029837206-abbe2b7620e3> |
| `gallery-6.jpg` | Stretching / recovery | <https://images.unsplash.com/photo-1583454110551-21f2fa2afe61> |

The downloaded files did not include photographer metadata. Unsplash does not
require attribution, but if this demo becomes a commercial site, identify the
photographers or replace the photos with the gym's own licensed photography, and
update this file.

## Fonts

| Font | Use | Licence |
| ---- | --- | ------- |
| **Anton** by Vernon Adams | Display headings on the site and cover/headings in the PDF | [SIL Open Font License 1.1](https://openfontlicense.org/) |
| **Inter** by Rasmus Andersson | Body text | [SIL Open Font License 1.1](https://openfontlicense.org/) |

Both are loaded through `next/font/google`, which self-hosts the files at build
time. The PDF generator runs offline using the bundled
`scripts/fonts/Anton-Regular.ttf` and the standard Helvetica faces built into
PDF readers. The full SIL Open Font License for Anton is included at
`scripts/fonts/OFL.txt`.

## Libraries

| Package | Licence |
| ------- | ------- |
| [Next.js](https://nextjs.org) | MIT |
| [React](https://react.dev) | MIT |
| [Tailwind CSS](https://tailwindcss.com) | MIT |
| [Framer Motion](https://www.framer.com/motion/) | MIT |
| [pdf-lib](https://pdf-lib.js.org) | MIT |
| [@pdf-lib/fontkit](https://github.com/Hopding/fontkit) | MIT |
| [tsx](https://github.com/privatenumber/tsx) | MIT |
| [TypeScript](https://www.typescriptlang.org) | Apache-2.0 |

Icons in `components/ui/Icons.tsx` are simple inline SVGs drawn for this
project; no third-party icon set is bundled.

## Content

- Gym name, address, phone number, email, Instagram handle, plans, trainer
  names, testimonials and FAQ answers are **fictional demo content**.
- Testimonials are marked `sample: true` and are shown only while
  `demoMode: true`.
- The workout guide is general beginner fitness information, not medical
  advice. It contains no diet, calorie or supplement recommendations.
