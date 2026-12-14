// Talks, interviews and panels, shown on the home page. Newest first; add new ones at the top.

export type MediaItem = {
  title: string;
  url: string;
  platform: string;
  year: string;
  description: string;
  tags: string[];
  lang: "es" | "en";
};

export const MEDIA: MediaItem[] = [
  {
    title: "Conferencia: Mi carrera hacia Google",
    url: "https://www.youtube.com/watch?v=7TF6DWTW6jg",
    platform: "YouTube",
    year: "2024",
    description: "Talk for systems engineering students at my university in Argentina about my path to Google.",
    tags: ["Career", "Students"],
    lang: "es",
  },
  {
    title: "Explorando el universo de los datos: cómo se hacen los productos que amamos",
    url: "https://www.youtube.com/watch?v=9wEfFLcN14E",
    platform: "YouTube",
    year: "2024",
    description: "How the products we love are built on data, and what a product manager does with it.",
    tags: ["Data", "PM"],
    lang: "es",
  },
  {
    title: "Sobremesa: entrevista a Gabriela Caballero",
    url: "https://www.youtube.com/watch?v=8NieLyKCrbM",
    platform: "Argentine TV",
    year: "2022",
    description: "TV interview about my career in tech and working at Google.",
    tags: ["TV", "Interview"],
    lang: "es",
  },
];

