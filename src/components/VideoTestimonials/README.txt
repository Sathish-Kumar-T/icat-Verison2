ICAT VIDEO TESTIMONIALS — UPDATED WITH FIVE OFFICIAL YOUTUBE VIDEOS

Included files:
- VideoTestimonials.tsx
- VideoTestimonials.css

IMPLEMENTATION
1. Copy both files into your project's src/components/ folder.
2. Import the component in the homepage file:

   import VideoTestimonials from "./components/VideoTestimonials";

3. Add the component where you want the testimonials section to appear:

   <VideoTestimonials />

4. Save the files and run your project. No extra npm package is required.

VIDEO DETAILS
The five videos are embedded from YouTube using their video IDs. The component
loads a YouTube thumbnail for each card and opens the corresponding video in a
modal when a card is clicked. Closing the modal stops playback because the iframe
is removed from the page.

- Karthikeyan — CG Artist, UG Media Technology
  https://www.youtube.com/watch?v=Q_uQwB8wZ0g
- Jahnvi Sridhar — Graphic Designer, M.Sc Multimedia
  https://www.youtube.com/watch?v=u8r5sL_OOmQ
- Aishwarya Mohandas — UI/UX Designer, UG Media Technology
  https://www.youtube.com/watch?v=s0p6CkjrpXw
- Abhinesh — Motion Graphics Designer, PG VFX
  https://www.youtube.com/watch?v=aHwPbxNokcw
- Srilakshmi — Designer, UG Fashion Design
  https://www.youtube.com/watch?v=G2BjXDc5rfo

NOTES
- The original videos are hosted by YouTube; this package embeds them and does
  not contain downloaded MP4 files.
- The thumbnail images are loaded from YouTube's public hqdefault thumbnail URL.
- The component retains the existing ICAT blue styling and responsive card layout.
- To change a student or video, edit the testimonials array near the top of
  VideoTestimonials.tsx. Keep each YouTube video ID in videoId.
