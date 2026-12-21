// One entry per Project. Leave URLs empty until they are real.
// `status` is one of: "placeholder", "in progress", "shipped".
export const projects = [
  {
    title: "Waving at My Laptop",
    description:
      "A camera-free desk build that uses an Arduino UNO R4 Minima and an HC-SR04 ultrasonic sensor to control volume and media playback with hand gestures.",
    techStack: ["Arduino UNO R4", "HC-SR04", "Python", "scikit-learn", "pyautogui"],
    githubUrl: "",
    liveUrl: "",
    devlogUrl: "/devlog/2026-12-21-ultrasonic-hand-gestures",
    videoUrl: "/projects/ultrasonic-hand-gestures/working.mp4",
    status: "shipped",
    featured: true,
  },
  {
    title: "Second project",
    description:
      "Placeholder for the next Project. Add a short description, the stack, and real links when it is ready.",
    techStack: ["TBD"],
    githubUrl: "",
    liveUrl: "",
    status: "placeholder",
    featured: false,
  },
];
