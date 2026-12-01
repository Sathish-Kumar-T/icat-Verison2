ICAT VIDEO TESTIMONIALS

Files:
- VideoTestimonials.tsx
- VideoTestimonials.css

1. Copy both files into src/components/.
2. Add five portrait poster images:
   public/assets/images/testimonials/student-01.jpg ... student-05.jpg
3. Add five MP4 videos:
   public/assets/videos/testimonials/student-01.mp4 ... student-05.mp4
4. Import and render in the homepage:

   import VideoTestimonials from "./components/VideoTestimonials";

   <VideoTestimonials />

5. Replace the sample names, programmes, roles and companies in the testimonials
   array at the top of VideoTestimonials.tsx.

No extra npm packages required. Desktop uses five columns, tablet uses three
columns, and mobile uses a swipeable horizontal card row. Clicking a card opens
a video modal with native controls. Styles are scoped to .icat-testimonials.
