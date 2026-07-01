// ── Import images based on your folder screenshot ──
// ImagesData.jsx
import img2 from "../assets/gallery/2.jpg";
import img7 from "../assets/gallery/7.jpg";
import img8 from "../assets/gallery/8.jpg";
import img9 from "../assets/gallery/9.jpg";
import img10 from "../assets/gallery/10.jpg";
import img11 from "../assets/gallery/11.jpg";
import img12 from "../assets/gallery/12.jpg";
import img13 from "../assets/gallery/13.jpg";
import img14 from "../assets/gallery/14.jpg";
import img15 from "../assets/gallery/15.jpg";
import img16 from "../assets/gallery/16.jpg";
import img17 from "../assets/gallery/17.jpg";
import img18 from "../assets/gallery/18.jpg";
import img19 from "../assets/gallery/19.jpg";
import img21 from "../assets/gallery/21.jpg";
import img23 from "../assets/gallery/23.jpg";
import img24 from "../assets/gallery/24.jpg";
import img25 from "../assets/gallery/25.jpg";
import img26 from "../assets/gallery/26.jpg";
import img27 from "../assets/gallery/27.jpg";
import img28 from "../assets/gallery/28.jpg";
import img29 from "../assets/gallery/29.jpg";
import img30 from "../assets/gallery/30.jpg";
import img33 from "../assets/gallery/33.jpg";
import img35 from "../assets/gallery/35.jpg";
import img36 from "../assets/gallery/36.jpg";
import img37 from "../assets/gallery/37.jpg";
import img38 from "../assets/gallery/38.jpg";
import img39 from "../assets/gallery/39.jpg";
import img40 from "../assets/gallery/40.jpg";
import img41 from "../assets/gallery/41.jpg";
import img42 from "../assets/gallery/42.jpg";
import img43 from "../assets/gallery/43.jpg";
import img44 from "../assets/gallery/44.jpg";
import img45 from "../assets/gallery/45.jpg";
import img46 from "../assets/gallery/46.jpg";
import img47 from "../assets/gallery/47.jpg";
import img48 from "../assets/gallery/48.jpg";
import img49 from "../assets/gallery/49.jpg";
import img50 from "../assets/gallery/50.jpg";
import img52 from "../assets/gallery/52.jpeg"; // Note: This one is .jpeg

// ── Courses Images Array (First 14 images) ──
export const coursesImages = [
  { id: 2, src: img2, alt: "Course Image", category: "courses" },
  { id: 7, src: img7, alt: "Course Image", category: "courses" },
  { id: 8, src: img8, alt: "Course Image", category: "courses" },
  { id: 9, src: img9, alt: "Course Image", category: "courses" },
  { id: 10, src: img10, alt: "Course Image", category: "courses" },
  { id: 11, src: img11, alt: "Course Image", category: "courses" },
  { id: 12, src: img12, alt: "Course Image", category: "courses" },
  { id: 13, src: img13, alt: "Course Image", category: "courses" },
  { id: 14, src: img14, alt: "Course Image", category: "courses" },
  { id: 15, src: img15, alt: "Course Image", category: "courses" },
  { id: 16, src: img16, alt: "Course Image", category: "courses" },
  { id: 17, src: img17, alt: "Course Image", category: "courses" },
  { id: 18, src: img18, alt: "Course Image", category: "courses" },
  { id: 19, src: img19, alt: "Course Image", category: "courses" },
];

// ── Classroom Images Array (Next 13 images) ──
export const classroomImages = [
  { id: 21, src: img21, alt: "Classroom Session", category: "classroom" },
  { id: 23, src: img23, alt: "Classroom Session", category: "classroom" },
  { id: 24, src: img24, alt: "Classroom Session", category: "classroom" },
  { id: 25, src: img25, alt: "Classroom Session", category: "classroom" },
  { id: 26, src: img26, alt: "Classroom Session", category: "classroom" },
  { id: 27, src: img27, alt: "Classroom Session", category: "classroom" },
  { id: 28, src: img28, alt: "Classroom Session", category: "classroom" },
  { id: 29, src: img29, alt: "Classroom Session", category: "classroom" },
  { id: 30, src: img30, alt: "Classroom Session", category: "classroom" },
  { id: 33, src: img33, alt: "Classroom Session", category: "classroom" },
  { id: 35, src: img35, alt: "Classroom Session", category: "classroom" },
  { id: 36, src: img36, alt: "Classroom Session", category: "classroom" },
  { id: 37, src: img37, alt: "Classroom Session", category: "classroom" },
];

// ── Events Images Array (Remaining 14 images) ──
export const eventsImages = [
  { id: 38, src: img38, alt: "Event Celebration", category: "events" },
  { id: 39, src: img39, alt: "Event Celebration", category: "events" },
  { id: 40, src: img40, alt: "Event Celebration", category: "events" },
  { id: 41, src: img41, alt: "Event Celebration", category: "events" },
  { id: 42, src: img42, alt: "Event Celebration", category: "events" },
  { id: 43, src: img43, alt: "Event Celebration", category: "events" },
  { id: 44, src: img44, alt: "Event Celebration", category: "events" },
  { id: 45, src: img45, alt: "Event Celebration", category: "events" },
  { id: 46, src: img46, alt: "Event Celebration", category: "events" },
  { id: 47, src: img47, alt: "Event Celebration", category: "events" },
  { id: 48, src: img48, alt: "Event Celebration", category: "events" },
  { id: 49, src: img49, alt: "Event Celebration", category: "events" },
  { id: 50, src: img50, alt: "Event Celebration", category: "events" },
  { id: 52, src: img52, alt: "Event Celebration", category: "events" },
];

// ── All Images Combined ──
export const allImages = [
  ...coursesImages,
  ...classroomImages,
  ...eventsImages,
];