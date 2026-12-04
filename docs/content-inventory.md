# Content inventory

**Source of truth for wording:** `reference/pages/<page>/text.txt` (visible text, exactly as rendered) and `page.html` (markup, including bold spans and hidden content).
In Stage 2 all copy moves into `lib/content.ts`, verbatim. The "Reconstructed in" column will be filled in as each page is built.

Original spelling, punctuation and capitalisation are preserved, including "Practioners", "focuse", "Counseling/Counselling" and "a successful … professionals".

## Page → capture folder

| Page | Capture folder | Reconstructed in |
| --- | --- | --- |
| Home | `reference/pages/root/` (`index_php_home2/` has the counters after animation) | pending (Stage 4) |
| About | `reference/pages/index_php_about/` | pending |
| Services | `reference/pages/index_php_services/` | pending |
| Vineyard Insights | `reference/pages/index_php_vineyard_insights/` | pending |
| Article | `reference/pages/index_php_vineyard_insights_the_making_of_a_legacy_first_steps_in_the_trump_era/` | pending (decision I-2) |
| Contact | `reference/pages/index_php_contact_view_contact_id_1_contact_catid_4/` | pending |

## Site-wide

- Organisation name: **Vineyard Transformative Training & Counseling**
- Meta description (every page): "Vineyard Transformative Training & Counseling is led by experienced professionals specializing in executive support, training, and personal growth."
- Telephone: **+254 706 671 468** (`tel:+254706671468`)
- Email: **info@vineyardttc.co.ke**
- Copyright: "© {year} Vineyard Transformative Training & Counseling."
- Footer headings: "Information", "Quick Links"; links: Home, About, Services, Contact
- Main menu: Home, About, Services, Vineyard Insights, Contact Us
- Page titles (`<title>`): Home, About, Services, Vineyard Insights, Contact, "The Making of a Legacy: First Steps in the Trump Era"
- Open Graph: `og:site_name` "Vineyard Transformative Training & Counseling", `og:locale` en_GB, `twitter:card` summary

## Hidden content (not in the visible-text captures)

These are recorded here verbatim because they only appear after interaction.

### Home: hero slider, slide 2
- "ALLOWING WHAT WE KNOW, SKILLS AND ENCOUNTERS"
- "TO BENEFIT OTHERS TO BLOSSOM AND ABOUND"
- Button: "LEARN MORE"

### Home: counter values (animated from 0)
| Number | Label |
| --- | --- |
| 30 | Years of Experience |
| 3 | Counselling Psychologists |
| 3 | Life Coaches |
| 3 | Medical Practioners |

### About: accordion
**Our Mission** (open by default)
> Effortless energies to inspire humans by loving, caring and showing mercy

**Our Vision**
> Living love, caring and showing mercy to humanity

**Our Values** (five list items)
- Expressing care to humankind
- Loving humanity by being supportive
- Prompting human beings to feel significant
- Regarding the good in humanity
- Donating our time to attend to humankind

### About: team biographies ("Learn More" pop-ups)

**Susan Daisy Anyango Muga**, Professional Secretary/Counsellor
> Susan Muga is a successful, experienced and knowledgeable professional secretary with a wealth of experience in providing and streamlining executive level administrative support. With a proven track record of managing multiple tasks simultaneously, she maintains high levels of accuracy and efficiency. Susan is highly organized and able to prioritize tasks effectively. She is a reliable and committed team player with excellent communication and interpersonal skills. Susan doubles up as a Licensed Counselling Psychologist with several years of experience specializing in advocacy and behavioral interventions to promote positive change and improve overall well-being as her service to humanity. She has a proficiency in group facilitation and multidisciplinary collaboration. To crown it all, Susan is an author of hands-on life changing titles. Committed to fostering personal growth and resiliency through compassionate and culturally responsive care; she is adept in establishing trusted relationships, empowering clients and achieving meaningful outcomes.

**Dr Favours Adeya, MBChB**, Medical Practioner, and **Dr Saida Salim**, Medical Practitioner. Both pop-ups contain the same text on the original:
> Patient-focused medical practitioner with background delivering attentive care. Focused on evaluating patients and making accurate diagnoses for proper treatment planning and disease prevention. Excellent problem-solver skilled at making high-risk decisions under immense pressure.
>
> - Promoting self-care, general health education and practical advice for patients to maintain positive wellbeing.
> - Providing patient after-care such as counselling and rehabilitation plans.
> - Evidence-based pain management plans

(The three sentences after the first paragraph run together in the extracted text, which indicates list items. Stage 4 will match the original markup in `page.html`.)

### Services: animated headline
"Grab yourself a **COPY** of these inspiring publications." The animated word list is `COPY`, `COPY`, `COPY` (the same word three times), so it types and deletes "COPY" in a loop.

### Services: bold spans
- "We offer **corporate trainings** to administrative and secretarial staff…"
- "Encounter a one on one with Daisy Muga's **Five-in-one mentorship** and coaching program classics…"
- "We offer **Psychological and Christian Counselling** separately…"
- "We **speak to audiences** across board…"

### Article (decision I-2)
The full body is in the article's `text.txt`. It is template demo text (video games, blank cassette tapes) and is unrelated to the organisation. Metadata: category "Blog", 27 August 2021, Hits: 35, rating (0).

## Not retrievable

Nothing outstanding. The contact-form recipient address cannot be seen from outside (decision I-9).
