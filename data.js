window.SITE = {
  name: "Yu-Yi Wei",
  email: "", cv: "", // Public email and CV file path or URL
  photo: "", photoAlt: "", awards: "", activities: "",
  github: "https://github.com/chiheo",
  school: "National Cheng Kung University",
  major: "Engineering Science",
  intro: [
    "I love turning ideas into things people can touch, play with, and experience.",
    "My interests lie in human–computer interaction, robotics, and physical computing."
  ],
  about: [
    "Hi, I’m Yu-Yi, an Engineering Science student at National Cheng Kung University, originally from Su’ao, a coastal town in Yilan, Taiwan.",
    "I have always been curious about how small details in everyday interactions can shape the way people feel. Studying engineering has given me the tools to build things, while exploring design has encouraged me to think more deeply about the people who experience them.",
    "From learning woodworking in the Department of Industrial Design to collaborating with designers on multisensory installations and developing VR experiences, I have found that I especially enjoy working at the intersection of different disciplines.",
    "I’m currently exploring human–computer interaction and robotics, with a particular interest in how physical objects can sense, move, and respond to people.",
    "I enjoy learning by making, exchanging ideas with people from different backgrounds, and discovering unexpected possibilities along the way."
  ],
  cvAbout: "I’m from Su’ao, Yilan, Taiwan. I like connecting code, sensors, and physical devices to build prototypes people can try for themselves. My projects span VR, embedded prototyping, and learning-based navigation.",
  portrait: "wiring.svg",
  portraitAlt: "",
  education: "B.S. expected June 2028 · Tainan, Taiwan",
  experience: "Vice President and Head of Public Relations, Engineering Science Student Association. Deputy Coordinator, Engineering Science Camp.",
  skills: "Python, C, C#, Unity, Pygame, ESP32-S3, ESP8266, 8051, user interviews and prototype iteration.",
  courses: "Data Structures, Operating Systems, Probability and Statistics, Electronics, Signals and Systems, Design Thinking and Psychology.",
  // Media paths are relative to index.html. Use MP4/WebM for preview and demo.
  // insights: [[insight, response]], figures: [[src, alt, caption]],
  // references: [[label, url]]. All optional fields can be omitted.
  projects: [
    {
      featured: true, preview: "",
      slug: "pizzalab", title: "Pizzalab", category: "VR game", status: "Completed",
      role: "User research & VR development",
      // summary: homepage card & CV. tagline: project page only.
      summary: "In this VR game, players throw pizzas to customers, matching each order and judging how far to throw.",
      tagline: "Turning exercise data into playful, personalized feedback.",
      cover: "pizza.svg", alt: "Illustration of a slice of pizza flying through the air",
      tags: ["Virtual Reality", "User Research", "Generative AI"],
      contribution: "I conducted many of the interviews and helped refine the VR interactions. I also worked on real-time information, the results screen, the photo wall, and API integration for AI feedback and play history.",
      // facts replace the "My role" block on the project page
      facts: [
        ["Role", "User Research & Unity Development"],
        ["Team", "5 members"],
        ["Date", "July 2026"],
        ["Tools", "Unity 6, C#, Meta Quest 3, Gemini, FastAPI"]
      ],
      // TODO: add a gameplay clip (throw → dodge → results) once the demo is verified
      demo: "", question: "", insights: [], figures: [],
      architecture: "", reflection: "",
      // Section body: a string or an array of paragraphs; "> " starts a pull quote.
      // Add [src, alt, caption] after the body once photos are ready.
      sections: [
        ["Overview", "You have three minutes to run a pizza counter in VR. Throw each pizza like a frisbee, aim for the right customer, and duck if they throw it back. At the end of your shift, an AI boss reviews your performance."],
        ["01 / Understanding Users", [
          "I co-designed our semi-structured interview guide and conducted 13 of our team’s 19 interviews with people aged 20–27. Participants wanted feedback they could easily share with friends, especially something that showed what happened during a workout.",
          "> How might we turn exercise data into a story people want to share?"
        ]],
        ["02 / From Prototype to Experience", "I built a rough Unity prototype to test the core game loop. Customers appeared at different distances and grew impatient as they waited. I also worked on reusable prefabs and refined how players grabbed pizzas and read orders in VR."],
        ["03 / Beyond the Numbers", [
          "An accuracy score tells you how often you missed. A photo of a customer covered in sauce tells you where the pizza went.",
          "I worked on the results screen and photo wall, integrated Gemini to generate the boss’s comments and player portraits, and built a FastAPI service so players could revisit their rounds in an online gallery."
        ]],
        ["04 / Outcome & Reflection", "Our team won the Best Demo Award at OpenHCI 2026. What surprised me most on demo day was how much some of the generated characters reminded me of the people I’d just watched play."]
      ],
      award: "Best Demo Award · OpenHCI 2026",
      // Shown once, at the end of the project page
      references: [
        ["Demo video", "https://www.youtube.com/watch?v=xnFiFFxm-k8"],
        ["GitHub", "https://github.com/KendellHsu/Pizzala"],
        ["Player gallery", "https://hsupingjhao.info/projects/pizzalab/gallery/"],
        ["Poster (PDF)", "https://hsupingjhao.info/assets/pdf/Pizzalab_poster.pdf"]
      ],
      links: []
    },
    {
      featured: true, preview: "", cover: "", alt: "",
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
      featured: true, preview: "", cover: "", alt: "",
      slug: "nexus", title: "neXus", category: "Physical interaction", status: "Completed",
      role: "Sensors & web development",
      summary: "Our interdisciplinary team combined air, mist, light, sound and heat in a multisensory installation.",
      contribution: "I worked on sensor integration and contributed to the website.",
      tagline: "A modular multisensory exhibit for outdoor products",
      // Add approved frames in order: { image or video, alt, caption }.
      storyboard: [],
      facts: [
        ["My role", "Sensor integration & web interface support"],
        ["Team", "Four industrial designers and two engineering students"],
        ["Project dates", "July 2025 – June 2026"]
      ],
      sections: [
        ["Overview", "How do you give someone a feel for a cooling jacket inside a trade show booth? In one scenario we designed, an exhibitor can adjust airflow and temperature around the jacket. For outdoor glasses, the same booth can pair wind with changing light."],
        ["Designing for a temporary booth", "Our team interviewed three exhibition-related companies and surveyed 23 brands. Exhibitors wanted to offer visitors a more immersive experience, but floor space, setup time, and staffing shaped what they could install. Taking a booth apart also raised a practical question about which parts could be used at the next show."],
        ["A kit of five sensory modules", "We built a prototype with five modules for light, sound, wind, heat, and mist. An exhibitor can attach a module to the booth, point it toward the product, and adjust its output through a web interface. Repositioning the modules lets the same hardware serve a different product or booth layout."],
        ["My engineering contribution", [
          "I worked with the industrial design team and another engineering student on the exhibition prototype. My work focused on the sensors, with circuit work and ESP8266 Wi-Fi integration. I also helped with the web interface and took part in discussions about where visitors would stand and how they would experience the wind.",
          "Those conversations changed how I thought about placement. The direction of a module mattered as much as the setting on the screen. Both shaped what a visitor standing in front of the product would feel."
        ]]
      ]
    },
    {
      featured: true, preview: "", cover: "", alt: "",
      slug: "ai-accessibility", title: "AI Accessibility",
      role: "Geometry and path engine, backend & UI contributions"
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
