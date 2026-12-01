export interface Author {
  name: string;
  avatar: string;
  bio: string;
  phone: string;
  email: string;
  facebook: string;
  instagram: string;
  instagramHandle: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  location: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  date: string;
  location: string;
  readTime: string;
  author: Author;
  tags: string[];
}

export const defaultAuthor: Author = {
  name: "Eugene Ibay",
  avatar: "/assets/aistudio/Messenger_creation_1251059606883258_136e3811.jpeg",
  bio: "Traveler, storyteller, and field journal writer sharing memorable journeys, local heritage, and everyday moments across the Philippines.",
  phone: "09851406677",
  email: "eugeneibay388@gmail.com",
  facebook: "https://www.facebook.com/share/1K9uB5aSP3/",
  instagram: "https://www.instagram.com/eug_baii?cnvx=aGEyaDU1cWE0a2hj",
  instagramHandle: "@eug_baii",
};

export const baguioPhotos: GalleryPhoto[] = [
  {
    src: "/assets/aistudio/received_2149566262518392_a6415524.jpeg",
    alt: "Panoramic view of the Igorot Stone Kingdom in Baguio City",
    caption: "Towering terraced stone structures of the Igorot Stone Kingdom framed by Baguio pine trees.",
    location: "Igorot Stone Kingdom, Baguio City",
  },
  {
    src: "/assets/aistudio/received_2055892635201902_13d7e65f.jpeg",
    alt: "Group photo with local Igorot guides in traditional attire beneath giant warrior statues",
    caption: "Meeting local Igorot guides in traditional woven attire beside the towering stone fortress.",
    location: "Igorot Stone Kingdom Courtyard",
  },
  {
    src: "/assets/aistudio/Messenger_creation_1251059606883258_136e3811.jpeg",
    alt: "Eugene Ibay wearing traditional Igorot woven garments and feathered headpiece",
    caption: "Trying on rented traditional Igorot attire to experience the vibrant woven patterns up close.",
    location: "Igorot Stone Kingdom, Baguio City",
  },
  {
    src: "/assets/aistudio/Screenshot_20261129-130819_4d550b4a.jpg",
    alt: "Friendly giant St. Bernard dog wearing white sunglasses and a red patterned scarf",
    caption: "Enormous St. Bernard dogs sporting sunglasses and cozy scarves in the cool mountain air.",
    location: "Baguio Field Trip Highlight",
  },
];

export const articles: Article[] = [
  {
    id: "1",
    slug: "baguio-field-trip-experience",
    title: "An Unforgettable Journey to the Summer Capital: My Baguio Field Trip Experience",
    excerpt:
      "From a bumpy morning start to crisp Cordillera mountain air, towering stone castles, traditional Igorot attire, and giant St. Bernard companions on our January 17, 2026 field trip.",
    coverImage: "/assets/aistudio/received_2149566262518392_a6415524.jpeg",
    date: "January 17, 2026",
    location: "Baguio City, Philippines",
    readTime: "4 min read",
    author: defaultAuthor,
    tags: ["Travel", "Baguio City", "Culture"],
  },
];
