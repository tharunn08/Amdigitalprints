============================================
   AM DIGITAL PRINTS — WEBSITE SETUP GUIDE
============================================

WHAT'S NEW IN THIS BUILD
────────────────────────
• Service cards on homepage now show real photos (with hover zoom)
• ID Cards removed — replaced with Sunboard Printing service
• Gallery added to navigation (Home > Services > Gallery > About > Contact)
• Brand-new Gallery page with masonry layout + lightbox
• Drop photos in /gallery/ — they appear automatically
• Loading screen now shows your real logo + smooth animation


FILES IN THIS PACKAGE
─────────────────────
index.html           → Home page
services.html        → All services overview
signboard.html       → Sign Boards
led-sign.html        → LED Signage
flex-banner.html     → Flex Banners
visiting-cards.html  → Visiting Cards
brochures.html       → Brochures & Flyers
vinyl.html           → Vinyl & Stickers
standee.html         → Roll-Up Standees
sunboard.html        → Sunboard Printing  (NEW — replaces ID Cards)
gallery.html         → Portfolio gallery   (NEW)
about.html           → About Us
contact.html         → Contact (WhatsApp form)
am-styles.css        → Shared design system
am-scripts.js        → Shared animations & logic
gallery-config.js    → Gallery photo registry (edit to add custom names)


GALLERY PAGE — How To Add Photos
────────────────────────────────
EASIEST WAY (no editing required):
  Drop your images into the /gallery/ folder, named:
    gallery1.jpg, gallery2.jpg, ... up to gallery50.jpg
  They appear automatically. Refresh the page.
  Supported formats:  .jpg  .jpeg  .png  .webp

FLEXIBLE WAY (any filename):
  1. Drop your image into /gallery/
  2. Open gallery-config.js in Notepad
  3. Add the filename inside EXTRA_GALLERY_PHOTOS:
       const EXTRA_GALLERY_PHOTOS = [
         "my-new-work.jpg",
       ];
  4. Save & refresh.

WHAT THE GALLERY AUTOMATICALLY INCLUDES:
  • All 8 service card photos
  • All service-page photos (signboard1-6, led1-6, etc.)
  • Anything you drop into /gallery/ (numbered or custom)


SUNBOARD SERVICE — Important
─────────────────────────────
service-sunboard.jpg is currently a placeholder (copy of signboard).
Replace it with a real sunboard photo, keep the same filename.
Also place 6 photos in /images/sunboard/ named sunboard1-6.jpg.


SERVICE PAGE PHOTOS
───────────────────
/images/signboard/  → signboard1.jpg ... signboard6.jpg
/images/led/        → led1.jpg ... led6.jpg
/images/flex/       → flex1.jpg ... flex6.jpg
/images/cards/      → card1.jpg ... card6.jpg
/images/brochures/  → brochure1.jpg ... brochure6.jpg
/images/vinyl/      → vinyl1.jpg ... vinyl6.jpg
/images/standee/    → standee1.jpg ... standee6.jpg
/images/sunboard/   → sunboard1.jpg ... sunboard6.jpg
All filenames lowercase, no spaces, .jpg extension.


CONTACT DETAILS
───────────────
Phone:    +91 97397 06789
WhatsApp: wa.me/919739706789
GSTIN:    29FUZPD5992L1ZB
Address:  No 481/2, 1st Floor, 50 Feet Road,
          Banashankari 3rd Stage, Bangalore — 560085
Instagram: @am_digital_prints
