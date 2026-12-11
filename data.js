window.SITE = {
  name: "Yu-Yi Wei",
  github: "https://github.com/chiheo",
  school: "National Cheng Kung University",
  major: "Engineering Science",
  intro: "I'm interested in human–computer interaction and robotics, especially how people respond to interactive systems that move, sense, or provide physical feedback.",
  about: "I’m from Su’ao, Yilan, Taiwan. I like connecting code, sensors, and physical devices to build prototypes people can try for themselves. My projects span VR, embedded prototyping, and learning-based navigation.",
  portrait: "cat.svg",
  portraitAlt: "A cat taking notes in an open notebook",
  education: "B.S. expected June 2028 · Tainan, Taiwan",
  experience: "Vice President and Head of Public Relations, Engineering Science Student Association. Deputy Coordinator, Engineering Science Camp.",
  skills: "Python, C, C#, Unity, Pygame, ESP32-S3, ESP8266, 8051, user interviews and prototype iteration.",
  courses: "Data Structures, Operating Systems, Probability and Statistics, Electronics, Signals and Systems, Design Thinking and Psychology.",
  projects: [
    {
      slug: "pizzalab", title: "Pizzalab", category: "VR game", status: "Completed",
      role: "User research & VR development",
      summary: "In this VR game, players throw pizzas to customers, matching each order and judging how far to throw.",
      cover: "pizza.svg", alt: "Illustration of a slice of pizza flying through the air",
      tags: ["Unity 6", "Meta Quest 3", "C#"],
      contribution: "I conducted many of the interviews and helped refine the VR interactions. I also worked on real-time information, the results screen, the photo wall, and API integration for AI feedback and play history.",
      sections: [
        ["Overview", "Our OpenHCI 2026 team built a pizza shop in VR. Customers react as they wait, and players get feedback when a delivery goes wrong."],
        ["User research", "Our team conducted semi-structured interviews with 19 people aged 20–27. We used the interviews to refine who we were designing for."],
        ["Implementation", "I worked on PlayerCardService in Unity. My API work covered the AI manager’s comments and players’ session history."]
      ],
      award: "Best Demo Award · OpenHCI 2026",
      links: [["My GitHub commits", "https://github.com/KendellHsu/Pizzala/commits?author=chiheo"]]
    },
    {
      slug: "plantpet", title: "PlantPet", category: "Robotics", status: "In progress",
      role: "Embedded prototyping",
      summary: "A plant-care robot that explores how slow, slightly awkward movements might communicate a plant’s needs.",
      tags: ["ESP32-S3", "Wi-Fi FTM", "Infrared"],
      sections: [["Prototype tests", "Tests include ESP32-S3 peripherals, a water pump, Wi-Fi distance measurement and infrared direction sensing."]]
    },
    {
      slug: "maze", title: "ML-Agents Maze", category: "Reinforcement learning", status: "Completed",
      role: "Simulation & analysis",
      summary: "I compared how agents navigate a maze using vectors, rays, grids, cameras and combinations of these inputs.",
      tags: ["Unity", "ML-Agents", "PPO"],
      sections: [["Method", "I examined how curriculum learning affected training stability and compared navigation using success rate and path efficiency."]]
    },
    {
      slug: "nexus", title: "neXus", category: "Physical interaction", status: "Completed",
      role: "Sensors & web development",
      summary: "Our interdisciplinary team combined air, mist, light, sound and heat in a multisensory installation.",
      contribution: "I worked on sensor integration and contributed to the website.",
      tags: ["ESP8266", "Multisensory interaction"]
    },
    {
      slug: "spatial-whisper", title: "Spatial Whisper", category: "Augmented reality", status: "In progress",
      summary: "Our team is exploring how directional audio and AR recognition can draw attention to details in places such as Hayashi Department Store.",
      tags: ["AR", "Spatial audio", "GPS"]
    },
    {
      slug: "little-universe", title: "Little Universe", category: "Interaction design", status: "In progress",
      summary: "Our entrepreneurship course project explores low-pressure ways to stay in touch with friends through digital postcards and emoji."
    },
    {
      slug: "medieval", title: "Medieval", category: "Game development", status: "Playable prototype",
      role: "Animal behavior, NPC interactions & HUD",
      summary: "A team-built 2D survival game with a day–night cycle, hunger, monsters and pets.",
      tags: ["Python", "Pygame"],
      links: [["My GitHub commits", "https://github.com/MiohitoKiri5474/PyGame-Medieval/commits?author=chiheo"]]
    }
  ]
};
