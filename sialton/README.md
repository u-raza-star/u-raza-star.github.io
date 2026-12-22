# Sialton Industries website (v3, owner review)

White/off-white professional theme (Beqo-inspired, not copied): black headlines with one blue accent line, original ribbon-S logo (no dot — distinct mark, no copied elements), black footer, green floating WhatsApp pill. Mobile-first, zoomable,
header in normal flow (scrolls away), slim mobile Quote + WhatsApp bar.
No prices anywhere. No fake reviews, samples, certificates or claims.
All garment images are SVG design visuals, labelled "Design visual" — image slots
(assets/img/*.svg) are ready to swap for real photos when samples exist.

## Owner placeholders to fill before launch
1. WhatsApp Business number — replace `contact.html#whatsapp` links with
   `https://wa.me/<number>?text=Hi%20Sialton%20Industries...` (see build_v3.py WA_HREF).
   Email buttons use the placeholder sales@sialton.com (build_v3.py EMAIL_HREF) —
   swap in the confirmed company email when the owner provides it; no fake number anywhere.
2. Full business address (footer, contact, about).
3. Owner name + photo + registration proof (about page).
4. MOQ per category, fabric/GSM, sample & bulk times (category spec tables).
5. Payment terms, sample charges, defect/remake policy (process + terms).
6. Quote form backend — currently opens email to sales@sialton.com.
7. Domain/hosting + company email (info@ / sales@sialton.com) activation.

Rebuild: `python3 ~/workspace/sialton/build_v3.py`
