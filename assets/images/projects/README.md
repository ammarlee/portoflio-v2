# Project screenshots

The project gallery currently uses designed CSS placeholders so the layout works before real screenshots are available.

## Replacing a placeholder

1. Save the screenshot in this folder using the matching file name (WebP is preferred, with a 16:10 ratio, for example `1600 × 1000`).
2. Open `index.html` and find the matching project card.
3. Replace the `.project-placeholder` block with an image:

```html
<img
  class="project__image"
  src="./assets/images/projects/healthcare-management.webp"
  alt="Healthcare Management Systems interface preview"
  width="1600"
  height="1000"
  loading="lazy"
>
```

4. Keep the `alt` text descriptive. Decorative previews can use an empty `alt=""` only when the project title already describes the image context.

## Suggested file names

| Project | File name |
| --- | --- |
| Healthcare Management Systems | `healthcare-management.webp` |
| Patient Booking Platform | `patient-booking.webp` |
| Conference Dashboard | `conference-dashboard.webp` |
| Career Finder | `career-finder.webp` |
| Techno Medical Services | `techno-medical.webp` |
| AHBS | `ahbs.webp` |

The `.project__image` class already applies the same `16 / 10` aspect ratio and `object-fit: cover` used by the placeholders.
