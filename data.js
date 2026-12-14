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
      projectType: "Workshop · OpenHCI", startDate: "2026-07",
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
      projectType: "Coursework · Robotics", startDate: "2026-09", endDate: "Present",
      summary: "A robotic planter designed to seek light and water, respond to human presence, and exhibit pet-like behaviors.",
      tagline: "A little plant with a life of its own.",
      heroFigure: ["assets/plantpet/plantpet_concept.png", "Hand-drawn concept sketches of the wheeled PlantPet robot and its separate watering station", "My early concept sketches of PlantPet and its watering station."],
      facts: [
        ["Timeline", "Fall 2026 – Present"],
        ["Members", "<strong>WEI,YU-YI</strong> · TSENG,LI-CHENG · LIN,CHENG-WEI"],
        ["Status", "In Progress"]
      ],
      roleItems: ["Concept Development & Sketching", "Sensor Circuit Prototyping", "Sensor Testing & Calibration", "Hardware Integration"],
      storyboardSection: "Work in Progress",
      storyboard: [
        {
          image: "assets/plantpet/chassis.jpg",
          alt: "Wheeled PlantPet prototype with annotations pointing to sensors",
          caption: "The mobile plant robot during development."
        },
        {
          image: "assets/plantpet/station.jpg",
          alt: "Watering station prototype with a water container and V-shaped guide",
          caption: "The watering station prototype during development."
        }
      ],
      sections: [
        ["The Idea", [
          "When I started growing potted plants over the summer, I began to wonder: what if my plants could find sunlight, seek water when they were thirsty, and interact with me when I was around?",
          "Inspired by the companionship of pets, we wanted to create a robotic planter that combines a living, growing plant with autonomous behaviors."
        ]],
        ["A Little Clumsy, by Design", [
          "Rather than making PlantPet move as efficiently as possible, we wanted its movements to feel a little clumsy.",
          "Pausing, turning, and occasionally moving in circles are part of our intended behavior design. We hope these behaviors allow people to understand its state through movement alone."
        ]],
        ["From Concept to Prototype", [
          "PlantPet consists of two interconnected systems: a mobile plant robot and a watering station. Together, they are designed to support autonomous movement, environmental sensing, and watering.",
          {figure: ["assets/plantpet/plantpet_system.png", "System diagram showing PlantPet’s sensors, ESP32 state machine, and its connection to the watering station", "System overview of the mobile plant robot and its watering station."]},
          "My work focuses on testing and integrating sensing modules, including soil moisture sensors, PIR sensors, and infrared transmitters and receivers.",
          "One of our main engineering challenges is locating the watering station. I experimented with Wi-Fi ranging and infrared detection, encountering inconsistent readings and exploring alternative approaches.",
          "Our team is currently exploring a combination of infrared sensing and mechanical guidance for docking."
        ], "assets/plantpet/plantpet_part.png", "Annotated sketches identifying PlantPet’s sensors, wheels, and alignment tab, plus the station’s infrared beacon, pump, and V-shaped guide", "Annotated components of the mobile planter and watering station."],
        ["Work in Progress", "We are currently integrating the sensing, movement, and watering systems while refining PlantPet's physical behaviors and exploring its potential as a tabletop companion."]
      ]
    },
    {
      slug: "maze", title: "ML-Agents Maze", category: "Reinforcement learning", status: "Completed",
      projectType: "Research project", startDate: "2025-09", endDate: "2026-09",
      summary: "How much of a maze does an agent need to see? We compared six ways of sensing the same environment and tested the trained agents on 200 unseen mazes.",
      tagline: "How does an agent’s view of a maze shape the route it learns?",
      tags: ["Unity ML-Agents", "Reinforcement Learning", "Navigation"],
      storyboard: [
        { image: "assets/maze/fig1a_maze_overview.png", alt: "View of the maze in Unity" },
        { image: "assets/maze/fig1b_camera_view.png", alt: "Grayscale top-down view of a maze from the agent’s camera" }
      ],
      storyboardCaption: "The maze in Unity and the top-down image available to the camera agent.",
      sections: [
        ["Overview", "A maze looks different to an agent that sees a grayscale image and one that senses walls along a handful of rays. Our team compared six ways of representing the same environment. We wanted to know which agents learned reliably, how often they found the goal in a new maze, and how directly they got there."],
        ["The experiment", [
          "We extended an earlier study of vector and raycast sensors with a grid, a top-down camera, and two hybrid inputs. The hybrids combined rays with either the agent’s position or the direction of the goal.",
          "We trained each configuration with the same PPO settings, with and without a curriculum of progressively larger mazes. Across 40 training runs per condition, the curriculum reduced variation in final reward for all six configurations."
        ]],
        ["Reaching the goal and finding a short route", [
          "We selected one model per condition and tested all 12 on the same 200 unseen mazes. The camera models illustrate why we tracked two outcomes.",
          {
            columns: ["Camera model", "Mazes solved", "Path efficiency on solved mazes"],
            rows: [
              ["Trained without curriculum", "81 / 200 (40.5%)", "0.362"],
              ["Trained with curriculum", "119 / 200 (59.5%)", "0.292"]
            ]
          },
          "The curriculum-trained camera model finished 38 more mazes. Its successful routes were less direct on average. Path efficiency compares the shortest possible route with the route the agent took. A value of 1 indicates a shortest path."
        ]],
        ["What we would test next", "Each result above comes from one selected model. Evaluating several models per condition would show how consistently that trade-off appears across training runs."]
      ],
      references: [["Project repository", "https://github.com/Unity-ML-Agent-project/Unity-maze-explorer-ML-Agent"]]
    },
    {
      featured: true, preview: "", cover: "", alt: "",
      slug: "nexus", title: "neXus", category: "Physical interaction", status: "Completed",
      projectType: "Interdisciplinary Collaboration", startDate: "2025-07", endDate: "2026-06",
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
      slug: "ai-accessibility", title: "LifeTwin",
      projectType: "Competition", startDate: "2026-11", endDate: "Present", sideProject: true,
      role: "Geometry and path planning, backend development, and UI contributions",
      summary: "LifeTwin simulates daily routes through a home. I worked on the geometry engine that finds tight passages and checks whether rearranging furniture improves clearance.",
      tagline: "A home-care planning tool for exploring how daily routines fit a living space.",
      facts: [
        ["Competition", "2026 National AI Project Creativity Competition"],
        ["School", "National Cheng Kung University"],
        ["My role", "Geometry and path planning, backend development, and UI contributions"]
      ],
      links: [["Watch the project demo", "https://www.youtube.com/watch?v=YnkGCmpH70o"]],
      storyboard: [
        {
          image: "assets/lifetwin/before.png",
          alt: "Original floor plan with a red route and a passage marked 72 cm where 75 cm is needed",
          caption: "Before · The original layout has a 72 cm bottleneck where the route needs 75 cm."
        },
        {
          image: "assets/lifetwin/after.png",
          alt: "Revised floor plan with a blue arrow showing the furniture moved along the kitchen wall",
          caption: "After · The AI-proposed layout moves the furniture along the kitchen wall."
        }
      ],
      sections: [
        ["A familiar route with a different mobility aid", "Could someone still get from the bedroom to the bathroom at night if they started using a walker? LifeTwin lets families and care managers explore that question on a floor plan. They can map out a daily routine and compare the space available for someone using a cane, a walker, or a wheelchair."],
        ["Finding the tightest point", [
          "I worked on the geometry engine behind these simulations. For each destination, it looks for the route with the widest clearance at its narrowest point. A short route past a sofa can have a tight squeeze, while a longer route around it can leave more room. The tool marks the bottleneck on the plan and reports its width.",
          "I contributed to the Python backend and parts of the web interface. The geometry calculations use Shapely and NumPy, and the interface lets users inspect the route in the context of their own layout."
        ]],
        ["Checking a proposed change", "Gemini proposes edits to specific pieces of furniture, such as rotating a table or moving a chair. The system applies each edit to the digital floor plan and runs the geometry checks again. If a proposal fails, the system returns the reason so Gemini can revise it. Families can compare the original and proposed layouts before moving anything at home."],
        ["Prototype evaluation", [
          "In our team’s tests, passage-width estimates had a mean error of 0.08 cm, and analysis took an average of 0.58 seconds per case.",
          "Users calibrate the floor plan scale against actual measurements."
        ]]
      ]
    },
    {
      slug: "spatial-whisper", title: "Spatial Whisper", category: "Augmented reality", status: "In progress",
      summary: "Our team is exploring how directional audio and AR recognition can draw attention to details in places such as Hayashi Department Store.",
      tags: ["AR", "Spatial audio", "GPS"]
    },
    {
      slug: "little-universe", title: "Little Universe", category: "Interaction design", status: "In progress",
      projectType: "Coursework · Entrepreneurship", startDate: "2026-09", sideProject: true,
      summary: "Our entrepreneurship course project explores low-pressure ways to stay in touch with friends through digital postcards and emoji."
    },
    {
      slug: "medieval", title: "Medieval", category: "Game development", status: "Playable prototype",
      projectType: "Coursework · Game Development", startDate: "2026-08", sideProject: true,
      role: "Animal behavior, NPC interactions & HUD",
      summary: "A team-built 2D survival game with a day–night cycle, hunger, monsters and pets.",
      tags: ["Python", "Pygame"],
      links: [["My GitHub commits", "https://github.com/MiohitoKiri5474/PyGame-Medieval/commits?author=chiheo"]]
    }
  ]
};
