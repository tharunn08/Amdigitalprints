/*
  ============================================================
  AM DIGITAL PRINTS — GALLERY CONFIGURATION
  ============================================================

  This file controls what photos appear on the Gallery page.

  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  HOW TO ADD NEW PHOTOS TO THE GALLERY  (super easy — 2 steps)
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  STEP 1 — Drop your photo file into the  gallery/  folder
           (the folder next to index.html).

  STEP 2 — Add the filename to the EXTRA_GALLERY_PHOTOS list below,
           between the square brackets, in quotes, with a comma
           after each entry. Example:

           const EXTRA_GALLERY_PHOTOS = [
             "my-best-work.jpg",
             "new-signage.jpg",
             "event-banner.jpg",
           ];

  That's it. Save the file, refresh the page — your photos appear.

  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  SUPPORTED IMAGE FORMATS
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    .jpg   .jpeg   .png   .webp   .gif

  Tips:
    • Use lowercase filenames (no spaces).  Good:  red-banner.jpg
                                            Bad:   Red Banner.JPG
    • Recommended size:  1200×900 px or similar.  Larger files
      will still work but make the page slower to load.
    • Optional: rename in sequence (gallery1.jpg, gallery2.jpg, …)
      to keep things tidy, but it's not required.

  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  AUTO-NUMBERED SLOTS (no editing needed)
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  In addition to the EXTRA_GALLERY_PHOTOS list, the gallery
  ALSO auto-loads any files named:

      gallery1.jpg, gallery2.jpg, … gallery50.jpg

  So if you simply rename your photos to those names and drop
  them in the gallery/ folder, they appear automatically —
  no need to edit this file at all.

  ============================================================
*/

// ── Your custom gallery photos go here ──────────────────────
//    (drop the file in /gallery/ and add its name below)
const EXTRA_GALLERY_PHOTOS = [
  // "example-banner.jpg",
  // "client-signboard.jpg",
];

// ── How many numbered slots to try (gallery1.jpg … galleryN.jpg) ──
const NUMBERED_SLOTS = 50;

// ── Service photos that always appear in the gallery ─────────
//    (these are the same photos used on the home page service cards;
//     they show up first so the gallery is never empty)
const SERVICE_GALLERY_PHOTOS = [
  { src: "service-sign.jpg",      caption: "Sign Boards" },
  { src: "service-led.jpg",       caption: "LED Signage" },
  { src: "service-flex.jpg",      caption: "Flex Banners" },
  { src: "service-cards.jpg",     caption: "Visiting Cards" },
  { src: "service-brochures.jpg", caption: "Brochures" },
  { src: "service-vinyl.jpg",     caption: "Vinyl Stickers" },
  { src: "service-standee.jpg",   caption: "Roll-Up Standees" },
  { src: "service-sunboard.jpg",  caption: "Sunboards" },

  // Service-page galleries (signboard1.jpg … signboard6.jpg, etc.)
  { src: "images/signboard/signboard1.jpg", caption: "Sign Board Work" },
  { src: "images/signboard/signboard2.jpg", caption: "Sign Board Work" },
  { src: "images/signboard/signboard3.jpg", caption: "Sign Board Work" },
  { src: "images/signboard/signboard4.jpg", caption: "Sign Board Work" },
  { src: "images/signboard/signboard5.jpg", caption: "Sign Board Work" },
  { src: "images/signboard/signboard6.jpg", caption: "Sign Board Work" },

  { src: "images/led/led1.jpg", caption: "LED Signage" },
  { src: "images/led/led2.jpg", caption: "LED Signage" },
  { src: "images/led/led3.jpg", caption: "LED Signage" },
  { src: "images/led/led4.jpg", caption: "LED Signage" },
  { src: "images/led/led5.jpg", caption: "LED Signage" },
  { src: "images/led/led6.jpg", caption: "LED Signage" },

  { src: "images/flex/flex1.jpg", caption: "Flex Banner" },
  { src: "images/flex/flex2.jpg", caption: "Flex Banner" },
  { src: "images/flex/flex3.jpg", caption: "Flex Banner" },
  { src: "images/flex/flex4.jpg", caption: "Flex Banner" },
  { src: "images/flex/flex5.jpg", caption: "Flex Banner" },
  { src: "images/flex/flex6.jpg", caption: "Flex Banner" },

  { src: "images/cards/card1.jpg", caption: "Visiting Card" },
  { src: "images/cards/card2.jpg", caption: "Visiting Card" },
  { src: "images/cards/card3.jpg", caption: "Visiting Card" },
  { src: "images/cards/card4.jpg", caption: "Visiting Card" },
  { src: "images/cards/card5.jpg", caption: "Visiting Card" },
  { src: "images/cards/card6.jpg", caption: "Visiting Card" },

  { src: "images/brochures/brochure1.jpg", caption: "Brochure" },
  { src: "images/brochures/brochure2.jpg", caption: "Brochure" },
  { src: "images/brochures/brochure3.jpg", caption: "Brochure" },
  { src: "images/brochures/brochure4.jpg", caption: "Brochure" },
  { src: "images/brochures/brochure5.jpg", caption: "Brochure" },
  { src: "images/brochures/brochure6.jpg", caption: "Brochure" },

  { src: "images/vinyl/vinyl1.jpg", caption: "Vinyl Print" },
  { src: "images/vinyl/vinyl2.jpg", caption: "Vinyl Print" },
  { src: "images/vinyl/vinyl3.jpg", caption: "Vinyl Print" },
  { src: "images/vinyl/vinyl4.jpg", caption: "Vinyl Print" },
  { src: "images/vinyl/vinyl5.jpg", caption: "Vinyl Print" },
  { src: "images/vinyl/vinyl6.jpg", caption: "Vinyl Print" },

  { src: "images/standee/standee1.jpg", caption: "Standee" },
  { src: "images/standee/standee2.jpg", caption: "Standee" },
  { src: "images/standee/standee3.jpg", caption: "Standee" },
  { src: "images/standee/standee4.jpg", caption: "Standee" },
  { src: "images/standee/standee5.jpg", caption: "Standee" },
  { src: "images/standee/standee6.jpg", caption: "Standee" },

  { src: "images/sunboard/sunboard1.jpg", caption: "Sunboard" },
  { src: "images/sunboard/sunboard2.jpg", caption: "Sunboard" },
  { src: "images/sunboard/sunboard3.jpg", caption: "Sunboard" },
  { src: "images/sunboard/sunboard4.jpg", caption: "Sunboard" },
  { src: "images/sunboard/sunboard5.jpg", caption: "Sunboard" },
  { src: "images/sunboard/sunboard6.jpg", caption: "Sunboard" },
];
