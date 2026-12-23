window.SITE = {
  name: "Yu-Yi Wei",
  email: "e94121193@gs.ncku.edu.tw", cv: "", // cv: leave empty so "CV" links open cv.html
  // The PDF shown on cv.html. cvPages are pictures of the same PDF for phones; redo them whenever the PDF changes.
  cvPdf: "assets/Yu-Yi_Wei_CV.pdf", cvPages: ["assets/cv-page-1.webp", "assets/cv-page-2.webp"],
  photo: "", photoAlt: "", awards: "", activities: "",
  github: "https://github.com/chiheo",
  school: "National Cheng Kung University",
  major: "Engineering Science",
  homePortrait: "assets/chiheo_portrait.webp",
  homeAbout: [
    "I'm a fourth-year undergraduate student in Engineering Science at National Cheng Kung University (NCKU), Taiwan, expecting to graduate in June 2028.",
    "My interests lie in <b>Human-Computer Interaction (HCI)</b>, particularly tangible interaction and human-robot interaction. I'm also curious about how computational approaches can help us better understand and design interactions.",
    "I enjoy learning through making, exploring unfamiliar ideas, and discovering unexpected possibilities along the way.",
    "Outside of engineering, I enjoy woodworking, a good cup of coffee, and conversations that introduce me to new perspectives."
  ],
  homeStatement: "I'm curious about how we can make technology understand us, and how we come to understand it.",
  headline: "Exploring HCI and robotics through prototypes that move, sense, and respond.",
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
  // Every project page uses the same order, so add new content under the matching heading:
  //   facts:    Timeline, Team, Advisor, Context, Tools, Focus, Status
  //   sections: Overview, Demo, My Role, (the project's own sections), Outcome, Reflection,
  //             Work in Progress (ongoing) or What's Next (finished), then reports and credits
  projects: [
    {
      featured: true,
      slug: "pizzalab", title: "Pizzalab", category: "VR game", status: "Completed",
      homeStudy: {
        label: "OpenHCI 2026",
        question: "How might we make exercise feel less intimidating and more playful?",
        method: "Our team conducted 19 semi-structured interviews about exercise habits and barriers. We designed a VR game that turns throwing pizzas into exercise and gives players personalized feedback after each round.",
        role: "I conducted about half of the interviews, built an early Unity prototype, and helped develop the game and its feedback interface."
      },
      projectType: "Workshop · OpenHCI", startDate: "2026-06", endDate: "2026-07", trailMonths: 0.75,
      caseStudyClass: "pizzalab-study",
      role: "User research & VR development",
      summary: "In this VR game, players throw pizzas to customers, matching each order and judging how far to throw.",
      tagline: "Turning exercise into a playful experience worth remembering.",
      cardCover: {cover: "assets/pizzalab/Pizzalab_title.png", alt: "Red Pizzalab lettering in front of a yellow clay-style spaceship on a dark background"},
      heroFigure: ["assets/pizzalab/Pizzalab_hero.webp", "Three in-game photos: a customer hit by a flying pizza, a customer with cheese on his head, and a restaurant floor covered in sauce", "In-game photos from one of my own chaotic shifts."],
      headerLinks: [
        ["GitHub", "https://github.com/KendellHsu/Pizzala"]
      ],
      award: "Best Demo Award · OpenHCI 2026", awardInHeader: true,
      facts: [
        ["Timeline", "Jun – Jul 2026"],
        ["Team", "Ping-Jhao Hsu, <b>Yu-Yi Wei</b>, Yen-Ning Huang, Yen-Chia Feng, Hsuan Ou Yang"],
        ["Context", "OpenHCI ’26"],
        ["Tools", "Unity, C#, Google APIs"],
        ["Focus", "HCI, VR, Embodied Interaction, Personalized Feedback"],
        ["Status", "Completed"]
      ],
      sections: [
        ["Overview", [
          "Pizzalab is a VR exercise game inspired by frisbee throwing. Players work at an alien pizza restaurant, delivering orders while dodging the pizzas angry customers throw back."
        ]],
        ["Demo", [{youtubeEmbed: ["Pizzalab demo", "xnFiFFxm-k8", "A demonstration of Pizzalab's gameplay and interactive experience."], videoFallback: true}]],
        ["My Role", [{list: [
          "Conducted approximately half of the team's 19 semi-structured interviews and participated in literature review and research synthesis.",
          "Developed an early Unity prototype with keyboard and mouse controls to explore gameplay mechanics.",
          "Implemented gameplay features and reusable prefabs in Unity.",
          "Developed parts of the post-game feedback interface and integrated Google APIs for personalized visual and textual feedback.",
          "Worked primarily on backend integration for the companion website, with additional contributions to its frontend."
        ]}]],
        ["Making Exercise Easier to Start", [
          "Through a literature review and 19 semi-structured interviews, we explored people's exercise habits, motivations, and barriers to participation. We found that wanting to exercise does not necessarily make it easy to start. Limited time, a lack of companionship, and concerns about one's abilities could discourage participation.",
          "With those concerns about ability in mind, we wanted to give players a reason to move without asking them to focus on athletic performance. In Pizzalab, throwing a pizza delivers an order, and ducking helps you avoid one flying back.",
          {figure: ["assets/pizzalab/Pizzalab_processphoto.webp", "Pizzalab teammates working together during the workshop", "Collaborating on research and design during the OpenHCI workshop."]}
        ]],
        ["Designing the Interaction", [
          "Players throw pizzas to match customers' orders within a limited time. Incorrect or late deliveries can result in pizzas being thrown back, encouraging players to dodge or duck. Colorful sauce splatters turn mistakes into playful moments.",
          "The team drew on published research and iterative testing to refine the throwing interaction. Physical activity becomes part of the game rather than a separate exercise task."
        ]],
        ["From Performance to Experience", [
          "During our internal playtesting, we noticed how easily we skipped past conventional statistics without remembering much about them. Instead of emphasizing scores alone, we explored ways to preserve small moments throughout the game through gameplay snapshots, personalized portraits, and humorous AI-generated reviews.",
          "The portraits follow the game's clay-style aesthetic, allowing players to see themselves as characters within the game world. A companion website extends the experience beyond VR, preserving each player's moments as a personal digital souvenir.",
          "> We wanted players to leave with a story, rather than just a score.",
          {group: "pizzalab-feedback", blocks: [
            {figure: ["assets/pizzalab/Pizzalab_personal_portrait.webp", "Yu-Yi’s clay-style character portrait with a personalized title and hashtags", "My personalized clay-style portrait, with a playful title and hashtags generated from the game experience."], enlarge: true},
            {figure: ["assets/pizzalab/Pizzalab_personal_bossnote.webp", "Personalized written feedback from the in-game boss", "A humorous AI-generated review of my gameplay performance."], enlarge: true}
          ]}
        ]],
        ["Outcome", [
          "Pizzalab was demonstrated at OpenHCI '26 and received the Best Demo Award. One memorable moment was seeing a generated clay-style portrait that closely resembled a judge who had tried the game. It was fun to see the virtual experience become something recognizable that players could keep.",
          {figure: ["assets/pizzalab/Pizzalab_BestDemo.webp", "Pizzalab team receiving the Best Demo Award", "Our team receiving the Best Demo Award at OpenHCI '26."]},
          {heading: "Project Poster", blocks: [
            {poster: ["assets/pizzalab/Pizzalab_poster_preview.webp", "Pizzalab project poster showing the research motivation, gameplay flow, and interaction design", "Our final project poster, presenting the research motivation, gameplay flow, and interaction design highlights.", "assets/pizzalab/Pizzalab_poster.pdf"]},
            "Team photos and poster courtesy of the Pizzalab team / OpenHCI ’26."
          ]}
        ]],
        ["Reflection", [
          "My previous experience with design thinking had led me to start by identifying problems and developing solutions. Through OpenHCI, I began to appreciate another side of HCI: exploring how familiar activities might be experienced differently. A working product can also be a way to explore these possibilities.",
          "This was my first experience of bringing user research, interaction design, and technical implementation together into a complete interactive experience. Working alongside teammates with different expertise showed me how much we could create through collaboration."
        ]]
      ]
    },
    {
      featured: true, preview: "", cover: "", alt: "",
      slug: "plantpet", title: "PlantPet", category: "Robotics", status: "In progress",
      homeStudy: {
        label: "Robotics",
        question: "Can a little clumsiness make a plant feel more alive?",
        method: "We're building a robotic planter that seeks light and water. We're exploring how pauses, turns, and occasional circles might help people interpret what the plant needs.",
        role: "Concept sketches, sensor prototyping, testing, and hardware integration."
      },
      projectType: "Coursework · Robotics", cardLabel: "Robotics · In progress", startDate: "2026-09", endDate: "Present",
      role: "Concept, sensor circuits & hardware integration",
      summary: "A robotic planter designed to seek light and water, respond to human presence, and exhibit pet-like behaviors.",
      tagline: "A little plant with a life of its own.",
      heroFigure: ["assets/plantpet/plantpet_concept.webp", "Hand-drawn concept sketches of the wheeled PlantPet robot and its separate watering station", "My early concept sketches of PlantPet and its watering station."],
      facts: [
        ["Timeline", "Sep 2026 – Present"],
        ["Team", "<b>Yu-Yi Wei</b>, Li-Cheng Tseng, Cheng-Wei Lin"],
        ["Status", "In Progress"]
      ],
      caseStudyClass: "plantpet-study",
      storyboardSection: "Work in Progress",
      storyboard: [
        {
          image: "assets/plantpet/chassis.webp",
          alt: "Wheeled PlantPet prototype with annotations pointing to sensors",
          caption: "The mobile plant robot during development."
        },
        {
          image: "assets/plantpet/station.webp",
          alt: "Watering station prototype with a water container and V-shaped guide",
          caption: "The watering station prototype during development."
        }
      ],
      sections: [
        ["Overview", [
          "A robotic planter designed to seek light and water, respond to human presence, and exhibit pet-like behaviors.",
          "When I started growing potted plants over the summer, I began to wonder: what if my plants could find sunlight, seek water when they were thirsty, and interact with me when I was around?",
          "Inspired by the companionship of pets, we wanted to create a robotic planter that combines a living, growing plant with autonomous behaviors."
        ]],
        ["A Little Clumsy, by Design", [
          "Rather than making PlantPet move as efficiently as possible, we wanted its movements to feel a little clumsy.",
          "Pausing, turning, and occasionally moving in circles are part of our intended behavior design. We hope these behaviors allow people to understand its state through movement alone."
        ]],
        ["My Role", [
          {list: [
            "Concept development and sketching",
            "Sensor circuit prototyping",
            "Sensor testing and calibration",
            "Hardware integration"
          ]}
        ]],
        ["From Concept to Prototype", [
          "PlantPet consists of two interconnected systems: a mobile plant robot and a watering station. Together, they are designed to support autonomous movement, environmental sensing, and watering.",
          {figure: ["assets/plantpet/plantpet_system.webp", "System diagram showing PlantPet’s sensors, ESP32 state machine, and its connection to the watering station", "System overview of the mobile plant robot and its watering station."]},
          "My work focuses on testing and integrating sensing modules, including soil moisture sensors, PIR sensors, and infrared transmitters and receivers.",
          "One of our main engineering challenges is locating the watering station. I experimented with Wi-Fi ranging and infrared detection, encountering inconsistent readings and exploring alternative approaches.",
          "Our team is currently exploring a combination of infrared sensing and mechanical guidance for docking."
        ], "assets/plantpet/plantpet_part.webp", "Annotated sketches identifying PlantPet’s sensors, wheels, and alignment tab, plus the station’s infrared beacon, pump, and V-shaped guide", "Annotated components of the mobile planter and watering station."],
        ["Work in Progress", "We are currently integrating the sensing, movement, and watering systems while refining PlantPet's physical behaviors and exploring its potential as a tabletop companion."]
      ]
    },
    {
      slug: "maze", title: "ML-Agents Maze", category: "Reinforcement learning", status: "Core Study Completed",
      homeStudy: {
        label: "Undergraduate Research",
        question: "How much of a maze does an agent need to see?",
        method: "We compared six ways for agents to sense their surroundings, trained them with and without curriculum learning, and evaluated 12 selected models on the same 200 unseen mazes.",
        role: "Experimental design, sensor implementation, training automation, data analysis, and visualization."
      },
      projectType: "Undergraduate Research Project", cardLabel: "Undergraduate research", startDate: "2026-01", endDate: "2026-09",
      caseStudyClass: "maze-study",
      cardCover: {cover: "assets/maze/maze_cover.webp", alt: "An overhead view of a Unity maze with the agent and a green goal"},
      summary: "How much of a maze does an agent need to see? We compared six ways of sensing the same environment and tested the trained agents on 200 unseen mazes.",
      tagline: "Exploring Perception and Learning in Autonomous Navigation",
      facts: [
        ["Timeline", "Jan – Sep 2026"],
        ["Team", "Guang-Chen Tai, <b>Yu-Yi Wei</b>, Yi-Wen Hu"],
        ["Advisor", "Shih-Yeh Chen"],
        ["Context", "Undergraduate Research Project"],
        ["Tools", "Unity, ML-Agents, C#, Python"],
        ["Status", "Core Study Completed"]
      ],
      heroVideo: {
        src: "assets/maze/mazevideo.mp4",
        poster: "assets/maze/mazevideo-poster.webp",
        alt: "An overhead view of a Unity maze with the agent and a green goal",
        caption: "An agent navigating a procedurally generated maze in Unity.",
        width: 638, height: 632, autoplayLoop: true
      },
      sections: [
        ["Overview", [
          "ML-Agents Maze is an undergraduate research project exploring how different sensory inputs and training strategies influence an agent's ability to navigate unfamiliar environments.",
          "Interested in combining machine learning with games and simulations, we started by reproducing and extending an existing maze navigation study. We built a Unity-based experimental environment to compare sensor configurations, investigate curriculum learning, and evaluate navigation performance on unseen mazes.",
          "> How does what an agent perceives affect how it learns and navigates?"
        ]],
        ["My Role", [
          "Working collaboratively in a three-member team, I contributed to both the technical implementation and the research process.",
          {list: ["Literature review and experimental design", "Maze environment adaptation and sensor implementation", "Training configuration and batch training automation", "Experimental data analysis and visualization", "Research report writing and documentation"]}
        ]],
        ["Experimental Design", [
          "We compared six observation configurations: Vector, Raycast, Grid, Camera, and two hybrid sensors combining raycasts with position or goal-direction information. Each configuration was trained with and without curriculum learning, using 40 independent runs per condition. Curriculum learning gradually increased maze difficulty by changing its size.",
          "We also investigated sensitivity to random seeds and evaluated twelve selected models on the same 200 unseen mazes using success rate, path efficiency, and success weighted by path length (SPL).",
          {heading: "Experiment at a Glance", blocks: [
            {metrics: [["6", "Sensor Configurations"], ["480", "Training Runs"], ["200", "Unseen Mazes"]]},
            "The 480 runs refer to the main comparison, excluding the additional shared-seed experiment."
          ]},
          {group: "maze-views", blocks: [
            {figure: ["assets/maze/fig1a_maze_overview.webp", "Unity maze with the start at bottom left and goal at top right", "The maze environment, with the agent starting at the bottom-left and the goal at the top-right."], enlarge: true},
            {figure: ["assets/maze/fig1b_camera_view.png", "Grayscale top-down observations from the camera sensor", "Top-down visual observation provided to the Camera agent."], enlarge: true}
          ]},
          {figure: ["assets/maze/fig2_parallel_environments.webp", "Multiple Unity maze environments arranged in parallel", "Parallel maze environments used for training."], enlarge: true}
        ]],
        ["Key Findings", [
          {heading: "More Information Does Not Always Mean Better Learning", blocks: [
            "The hybrid sensors did not outperform the other configurations as we had expected. However, their shorter raycasts and the fixed goal position limit what we can conclude about the effect of additional information alone."
          ]},
          {heading: "Learning Stability Matters", blocks: [
            "Curriculum learning reduced variation in final rewards across all six configurations. The number of runs ending with near-zero reward dropped from 54 out of 240 to just 3 out of 240.",
            {figure: ["assets/maze/fig4_final_reward.png", "Final reward comparison for the six sensor configurations, with and without curriculum learning", "Final rewards across independent training runs, comparing training with and without curriculum learning."], enlarge: true}
          ]},
          {heading: "Success Is Only Part of the Story", blocks: [
            "Curriculum learning improved navigation success for five of the six selected sensor models, but path efficiency declined for those five configurations. The best evaluated model reached a success rate of 59.5%, highlighting the remaining challenge of generalization. Only one selected model per condition was evaluated, so these results should not be interpreted as averages across all training runs.",
            {figure: ["assets/maze/fig5_tradeoff.png", "Scatter plot of success rate against path efficiency, labelled by sensor and curriculum condition", "On the same 200 unseen mazes, five of six sensor configurations showed higher success but lower path efficiency with curriculum learning. Each point represents one selected model, not an average across runs."], enlarge: true}
          ]}
        ]],
        ["Beyond Basic Navigation", [
          "Beyond the main sensor comparison study, we explored how reinforcement learning could be applied to more complex, game-like environments.",
          {heading: "Key & Door Maze", blocks: ["We introduced a sequential task in which the agent needed to collect a key before unlocking a door and reaching the goal. This required redesigning the reward structure to accommodate multiple objectives."]},
          {heading: "Dynamic Pursuit Maze", blocks: ["We introduced a moving pursuer into the maze and experimented with two approaches: a rule-based pursuer and a previously trained agent."]},
          "These extensions were exploratory prototypes. Their implementation records and demonstration materials are currently being reorganized."
        ]],
        ["Reflection", [
          "This was my first experience going through a research process, from finding a research topic and reviewing existing literature to designing experiments, analyzing results, and documenting our findings.",
          "One of the most time-consuming challenges was adapting the maze generation system across different maze sizes. Small changes could affect other components, such as goal placement, and often required extensive debugging.",
          "Through this project, I learned that research involves more than implementing an algorithm. It also requires asking meaningful questions, building reliable experimental environments, and carefully interpreting results."
        ]],
        ["Research Report", [
          "Full methodology, experimental results, and discussion.",
          {documentLink: ["View Research Report (PDF)", "assets/maze/report_preview.pdf"]}
        ]]
      ]
    },
    {
      featured: true, preview: "", cover: "", alt: "",
      slug: "nexus", title: "neXus", category: "Physical interaction", status: "Completed",
      homeStudy: {
        label: "Interdisciplinary Collaboration",
        question: "How can wind, mist, heat, light, and sound work together to shape a physical experience?",
        method: "I worked with industrial design students to build five independently controlled sensory modules for a multisensory installation.",
        role: "Component selection, circuit design, embedded programming, and hardware integration for the light, wind, and mist modules."
      },
      projectType: "Interdisciplinary Collaboration", cardLabel: "Collaboration · Completed", startDate: "2026-03", endDate: "2026-05",
      role: "Sensors & web development",
      summary: "Our interdisciplinary team combined wind, mist, light, sound and heat in a multisensory installation.",
      contribution: "I worked on sensor integration and contributed to the website.",
      editorial: true,
      tagline: "Bringing the Outdoors In",
      deck: "A modular multisensory exhibition system.",
      heroFigure: ["assets/nexus/nexus-hero.webp", "Five cylindrical sensory units on stepped display stands beside the neXus logo", "Product rendering of the five modular sensory units."],
      facts: [
        ["Timeline", "Mar – May 2026"],
        ["Team", [
          "<b>Industrial Design:</b> Pin-Yi Lin, Yu-Hsuan Chen, Ying-Ju Yu, Ying-Chi Lo",
          "<b>Engineering:</b> Li-Cheng Tseng, <b>Yu-Yi Wei</b>",
          "Product renderings and interface design materials are credited to the neXus team."
        ].join("<br>")],
        ["Tools", "ESP8266, Wi-Fi, Electronic Circuits, Web Development"],
        ["Status", "Completed"]
      ],
      sections: [
        ["Overview", [
          "neXus brings outdoor experiences into indoor exhibitions through five modular sensory elements: light, sound, wind, mist, and heat. These modules can be freely arranged and controlled to recreate environmental conditions for different product scenarios.",
          "I joined the project out of curiosity after seeing an open call for engineering collaborators from industrial design students."
        ]],
        ["Demo", [{youtubeEmbed: ["Experience neXus", "7GYz3Rosn7U", "Bringing outdoor sensory experiences into indoor exhibitions."], videoFallback: true}]],
        ["My Role", [
          "Hardware & Software Development",
          {list: [
            "Developed the light, wind, and mist modules, including component selection, circuit design, wiring, firmware development, and testing.",
            "Implemented Wi-Fi-based module control using ESP8266 microcontrollers.",
            "Collaborated on the web interface implementation, focusing on translating the designers' UI into a functional interface.",
            "Adapted power configurations and circuit layouts to fit the product enclosures."
          ]}
        ]],
        ["Design Question", ["> How might we make immersive experiences easier to deploy while making exhibition systems more reusable and adaptable?"]],
        ["From Interface to Physical Experience", [
          "Each sensory module has its own ESP8266 microcontroller and is controlled through its IP address over Wi-Fi. A unified web interface allows users to adjust and combine different sensory outputs in real time.",
          {architecture: [
            ["Light", "Brightness · RGB Color · Color Temperature"],
            ["Wind", "Fan Speed"],
            ["Mist", "On / Off"],
            ["Sound"],
            ["Heat"]
          ]},
          {youtubeEmbed: ["From Digital Control to Physical Output", "8y3D0Uu9DdA", "Real-time control of the physical sensory modules."], videoHeading: true, videoFallback: true, verticalVideo: true},
          {youtubeEmbed: ["Interface Design", "G5TC6oxMq54", "The team's interface design presentation."], videoHeading: true, videoFallback: true}
        ]],
        ["Beyond a Working Circuit", [
          "As we moved from early prototypes toward exhibition-ready modules, we replaced the initial rechargeable power setups with external power supplies and voltage regulators.",
          "Limited enclosure space and aesthetic requirements often meant that changing one component required reconsidering the entire circuit layout. The mist module was particularly challenging, as its internal layout needed to accommodate both water and electronics.",
          {figure: ["assets/nexus/nexus-hardware.webp", "Close-up of wiring and electronics inside a compact prototype module enclosure", "Hardware prototyping and circuit integration within a compact module enclosure."], narrow: true}
        ]],
        ["Outcome", [
          "All five sensory modules were successfully integrated into a working system and could be controlled through the web interface.",
          {list: ["Exhibited at the Young Designers' Exhibition.", "Semi-finalist, 23rd Y.S. Awards."]}
        ]],
        ["Reflection", [
          "This was my first extended collaboration with industrial design students. I was impressed by how thoroughly they developed their concepts and refined even the smallest visual details.",
          "It encouraged me to look beyond whether a circuit worked and consider how engineering decisions could support the overall experience. I enjoyed seeing how different ways of thinking came together in a physical product."
        ], "assets/nexus/nexus-team.webp", "All six team members in front of the completed neXus exhibition installation", "Our cross-disciplinary team with the completed neXus installation."]
      ]
    },
    {
      featured: true, preview: "", cover: "", alt: "",
      slug: "ai-accessibility", title: "LifeTwin", status: "In Development",
      award: "Special Award for AI for Social Good · the Sanhao AI Innovation Application Competition", awardInHeader: true,
      projectType: "Interdisciplinary Engineering & Interaction Design", cardLabel: "Home Care & Accessibility", startDate: "2026-11", endDate: "Present",
      caseStudyClass: "lifetwin-study",
      role: "Project Manager & Geometry Engine Developer",
      summary: "LifeTwin is an interactive web-based system that explores home accessibility through personalized simulations of everyday life.",
      tagline: "Exploring Everyday Accessibility Through Digital Twins",
      heroFigure: ["assets/lifetwin/3D_view.webp", "LifeTwin interface showing a furnished home in an interactive 3D view", "An interactive 3D representation of the home environment."],
      headerLinks: [
        ["Live Demo", "https://accessible-home.onrender.com/"]
      ],
      facts: [
        ["Timeline", "Nov 2026 – Present"],
        ["Team", "<b>Yu-Yi Wei</b>, Guang-Chen Tai, Yun-Jung Chang"],
        ["Tools", "Python, FastAPI, React, TypeScript, Three.js, OpenCV, Shapely, Gemini API (across the team)"],
        ["Focus", "Human-Centered AI, Accessibility, Interactive Simulation"],
        ["Status", "In Development"]
      ],
      sections: [
        ["Overview", [
          "LifeTwin is an interactive web-based system that explores home accessibility through personalized simulations of everyday life.",
          "By combining floor plans, individual mobility needs, and daily routines, the system allows families to visualize potential accessibility challenges under different mobility conditions. Generative AI proposes possible home adjustments, while geometric algorithms evaluate their spatial feasibility.",
          "Rather than replacing professional assessments, LifeTwin aims to support early exploration, planning, and conversations about accessible living."
        ]],
        ["Demo", [{youtubeEmbed: ["LifeTwin project demo", "YnkGCmpH70o"], videoFallback: true}]],
        ["My Role", ["Project Manager & Geometry Engine Developer", {list: [
          "<b>Project Management:</b> Served as the project manager, leading initial project planning, task allocation, and development coordination.",
          "<b>System Planning:</b> Established shared technical specifications and development documentation with AI assistance to support parallel development and iterative integration.",
          "<b>Geometric Analysis & Pathfinding:</b> Implemented core algorithms, including spatial rasterization, clearance analysis, A* search, and widest-path computation.",
          "<b>Geometric Validation:</b> Developed methods for validating furniture adjustments, detecting collisions, and evaluating wheelchair turning space.",
          "<b>Ongoing Exploration:</b> Investigating smartphone-based 3D reconstruction to capture real-world indoor environments."
        ]}]],
        ["From Space to Everyday Life", [
          "> What if we could simulate everyday life, rather than simply measure a space?",
          "LifeTwin began as a floor-plan-based accessibility checker. We explored existing approaches to home assessment, spatial visualization, and AI-generated layouts, including Housing Enabler, BIM-based checking, IKEA Kreativ, and LayoutGPT.",
          "As the project evolved, we became interested in going beyond measurements. We introduced customizable 3D characters, different mobility conditions, and daily routines, turning the floor plan into a more interactive representation of everyday life.",
          {clip: ["assets/lifetwin/character_customize.mp4", "Resident customization", "Customizing a resident's physical characteristics and mobility needs."]},
          "Families can explore how activities such as getting out of bed, preparing meals, or visiting the bathroom might be affected by changes in mobility, including the use of a cane, walker, or wheelchair.",
          {clip: ["assets/lifetwin/daily_simulation.mp4", "Daily simulation", "Simulating everyday activities within a personalized home environment."]}
        ]],
        ["Behind the Simulation", [
          {heading: "Finding the Widest Path", blocks: [
            "The shortest route is not necessarily the most accessible one. I implemented a geometric analysis engine that evaluates available clearance and searches for routes that maximize the minimum passage width along the way. It also identifies bottlenecks to help users understand where movement may be restricted.",
            "The engine uses spatial rasterization, distance transforms, A* search, and widest-path computation to evaluate navigation under different clearance requirements.",
            {figure: ["assets/lifetwin/2D_photo.webp", "Two-dimensional floor plan showing annotated navigation paths and accessibility constraints", "Visualizing accessibility constraints and navigation paths on a floor plan."], enlarge: true}
          ]},
          {heading: "AI Suggestions, Geometric Validation", blocks: [
            "Our system combines generative AI with geometric validation. AI proposes furniture adjustments, while the geometric engine checks for collisions, blocked doorways, and changes in accessibility. Proposed layouts can then be evaluated again before being presented to users.",
            "This approach separates the generation of suggestions from the spatial checks needed to assess their feasibility. The geometric model is a simplified representation of mobility and does not capture every aspect of real-world movement or safety.",
            {group: "lifetwin-comparison", blocks: [
              {heading: "Before", blocks: [{figure: ["assets/lifetwin/before_move.webp", "Accessibility analysis displayed on the original furniture layout", "Accessibility analysis before furniture adjustments."], enlarge: true}]},
              {heading: "After", blocks: [{figure: ["assets/lifetwin/after_move.webp", "Accessibility analysis displayed on the adjusted furniture layout", "Re-evaluating accessibility after furniture adjustments."], enlarge: true}]}
            ]}
          ]}
        ]],
        ["Reflection", [
          "Working on Pizzalab gave me a better understanding of how collaborative development works. In LifeTwin, I was able to apply that experience by breaking down a complex system into smaller tasks and organizing a workflow that supported continuous iteration.",
          "I also enjoyed how the project evolved through open-ended exploration. What started as a geometric accessibility checker gradually became an interactive representation of everyday life. One of my favorite parts was simply watching the little 3D characters move through the home.",
          "As we continue developing LifeTwin, I am curious about how we can better connect real-world spaces with interactive digital environments."
        ]],
        ["Work in Progress", [{heading: "From Real Spaces to Digital Environments", blocks: [
          "One of the remaining challenges in LifeTwin is the effort required to create an accurate floor plan.",
          "Our team is currently exploring a workflow that reconstructs real-world indoor environments in 3D and converts them into usable floor plans. My current focus is investigating how smartphones can be used to capture indoor spaces for 3D reconstruction.",
          "We hope to make the transition from physical spaces to interactive digital environments more accessible, without relying entirely on manual measurements and drawing."
        ]}]]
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
      slug: "medieval", title: "Medievil", category: "Game development", status: "Completed Prototype",
      projectType: "Coursework · Game Development", cardLabel: "Coursework · Prototype", startDate: "2026-08", sideProject: true,
      caseStudyClass: "medievil-study",
      summary: "A team-built 2D survival game with a day–night cycle, hunger, monsters and pets.",
      tagline: "A medieval survival game built in two weeks.",
      heroVideo: {
        src: "assets/medievil/gameplay.mp4",
        poster: "assets/medievil/gameplay-poster.webp",
        alt: "Gameplay frame from Medievil",
        caption: "A glimpse into the world of Medievil."
      },
      headerLinks: [["GitHub", "https://github.com/MiohitoKiri5474/PyGame-Medieval"]],
      facts: [
        ["Timeline", "Aug 2026 (2 weeks)"],
        ["Team", "<b>Yu-Yi Wei</b>, Kuan-Chi Lin, Yu-Hsiu Tai"],
        ["Tools", "Python, Pygame"],
        ["Focus", "Game Development, Rapid Prototyping"],
        ["Status", "Completed Prototype"]
      ],
      sections: [
        ["Overview", [
          "Medievil is a 2D medieval survival game developed by a team of three during an intensive two-week summer course, <em>Python Programming for Interactive Game Design</em>, at National Cheng Kung University.",
          "We wanted to create an engaging gameplay loop through resource management, survival challenges, and character interactions, encouraging players to keep progressing through the game."
        ]],
        ["My Role", [{list: [
          "<b>Gameplay Programming:</b> Implemented gameplay features in Python and Pygame, including the enemy spawning system.",
          "<b>Gameplay Balancing:</b> Adjusted parameters such as nighttime enemy spawn timing to refine difficulty and pacing.",
          "<b>UI Design:</b> Worked on interface layouts and the organization of gameplay information.",
          "<b>Asset Organization:</b> Organized game assets for integration into the project.",
          "<b>Collaborative Development:</b> Used GitHub extensively to coordinate development within a three-person team."
        ]}]],
        ["Core Gameplay", [
          {heading: "Gather & Build", group: "medievil-gameplay", blocks: [
            "During the day, players assign tasks such as chopping wood, mining, gathering food, and construction. Characters finish their current tasks before picking up new ones, allowing players to continuously assign work and accumulate resources.",
            {figure: ["assets/medievil/daytime-tasks.webp", "Daytime gameplay and task interface", "Assign tasks and gather resources during the day."], enlarge: true}
          ]},
          {heading: "Survive the Night", group: "medievil-gameplay", blocks: [
            "At night, the focus shifts from resource management to survival. Players face enemies and gain opportunities to upgrade after the nighttime battles, preparing for the next cycle.",
            {figure: ["assets/medievil/nighttime-survival.webp", "Nighttime gameplay and survival interface", "Nighttime introduces enemies and survival challenges."], enlarge: true}
          ]},
          {heading: "Animal Companions", group: "medievil-gameplay medievil-animals", blocks: [
            "Players can tame animals, keep them in enclosures, or have them follow the characters who tamed them. These interactions add variety to the survival experience.",
            {figure: ["assets/medievil/animal-companions.png", "Animals and characters in the game world", "Tamed animals can follow characters or stay in enclosures."], enlarge: true}
          ]}
        ]],
        ["Outcome", "At the end of the two-week course, we pitched our game and presented a live demo to an audience that included game industry professionals. We also showcased our playable prototype to attendees afterward."],
        ["Reflection", [
          "As my first Pygame project, Medievil challenged me to learn a new framework while developing a playable game within two weeks. Building on the GitHub collaboration experience I gained from Pizzalab, I became more comfortable with version control in a fast-paced team environment.",
          "I also learned to look beyond whether a feature worked: when enemies appear can influence the rhythm of a game, and the way information is arranged on screen can affect how easily players understand what is happening."
        ]],
        ["What's Next", [
          "> What if every playthrough felt a little different?",
          "I would like to explore unexpected events and animal companions with distinct personalities, creating more varied interactions between players and the game world. LLM-powered dialogue is one possible direction for future development.",
          "I am curious about what makes players want to return to a familiar world and discover something new."
        ]]
      ]
    },
    {
      slug: "woodworking", title: "Woodworking", status: "Completed",
      projectType: "Individual Coursework", cardLabel: "Coursework · Completed", startDate: "2025-09", endDate: "2026-01",
      caseStudyClass: "woodworking-study", customEnding: true,
      summary: "A hands-on exploration of woodworking, craftsmanship, and the creative possibilities of making mistakes.",
      tagline: "Learning through materials, tools, and craftsmanship.",
      heroFigure: ["assets/woodworking/woodworking-bandsaw.webp", "Yu-Yi working with a bandsaw in the woodworking workshop."],
      facts: [
        ["Timeline", "Sep 2025 – Jan 2026"],
        ["Team", "Individual fabrication (instructor-provided designs)"],
        ["Context", "Industrial Design Coursework, National Cheng Kung University"],
        ["Focus", "Physical Fabrication, Woodworking, Joinery, Craftsmanship"],
        ["Status", "Completed"]
      ],
      sections: [
        ["Overview", "Curious about woodworking, I took a hands-on course in the Department of Industrial Design. With no prior woodworking experience, I made a wooden picture frame and a bar stool based on instructor-provided designs, learning everything from material preparation to assembly and finishing."],
        ["Selected Works", [
          {group: "woodworking-stool-story", blocks: [
            {heading: "Bar Stool", blocks: [
              "Template-based shaping, joinery, assembly, and surface finishing.",
              {figure: ["assets/woodworking/woodworking-stool.webp", "Completed wooden bar stool on a lawn.", "My completed wooden bar stool."]}
            ]},
            {heading: "Turning Mistakes into Features", blocks: [
              "One of the most surprising things I learned about woodworking was how forgiving it could be.",
              "While experimenting with an angled edge, I accidentally cut my stool seat too small. On another occasion, I drilled the joinery holes on the wrong face of the wood, which eventually led to two little “ears” on the sides of my stool.",
              "I learned that mistakes do not always need to be hidden. Sometimes, they can become part of an object's character.",
              {group: "woodworking-ear", blocks: [
                "<b class=\"woodworking-accent\">A happy accident! <span aria-hidden=\"true\">★</span></b>",
                {figure: ["assets/woodworking/woodworking-ear.webp", "Small wooden protrusion beneath the stool seat.", "One of the little “ears” that came from a joinery mistake."]}
              ]}
            ]}
          ]},
          {heading: "Wooden Picture Frame", group: "woodworking-frame", blocks: [
            "Precision cutting, joinery, and edge finishing.",
            {figure: ["assets/woodworking/woodworking-frame.webp", "Handmade wooden picture frame held up against a campus view.", "A wooden picture frame, framing a little piece of campus."]}
          ]}
        ]],
        ["Learning by Making", [
          "Working directly with wood taught me to pay attention to material properties, dimensional accuracy, and the relationship between fabrication decisions and the final form. I practiced cutting, template-based shaping, joinery, and assembly throughout the semester.",
          {group: "woodworking-process", blocks: [
            {figure: ["assets/woodworking/woodworking-preparation.webp", "Yu-Yi preparing material at a workbench.", "Preparing and measuring materials."]},
            {figure: ["assets/woodworking/woodworking-router.webp", "Yu-Yi using a handheld router on a wooden component.", "Refining a wooden component with a router."]},
            {figure: ["assets/woodworking/woodworking-clamping.webp", "Yu-Yi securing a wooden workpiece with a clamp.", "Securing a workpiece before machining."]}
          ]},
          {heading: "Tools & Equipment", group: "woodworking-tools", blocks: [
            "During the woodworking course, I gained hands-on experience with a range of workshop tools, from material preparation and cutting to joinery, assembly, and surface finishing.",
            {definitions: [
              ["Material Preparation", "Jointer, Thickness Planer"],
              ["Cutting", "Table Saw, Bandsaw, Miter Saw, Scroll Saw"],
              ["Routing & Shaping", "Trim Router, Router Table, Horizontal Spindle Moulder"],
              ["Drilling & Joinery", "Vertical Drill Press, Horizontal Boring Machine, Domino Joiner, Biscuit Joiner"],
              ["Sanding & Finishing", "Belt Sander, Power Sander"],
              ["Assembly", "Woodworking Clamps, Hand Tools"]
            ]}
          ]},
          {heading: "Fabrication Techniques", group: "woodworking-techniques", blocks: [
            {list: ["Material Preparation", "Template-based Fabrication", "Dowel Joinery", "Domino Joinery", "Biscuit Joinery", "Routing", "Dry Fitting", "Assembly", "Surface Finishing"]}
          ]}
        ]],
        ["Workshop Notebook", [
          "Throughout the semester, I kept a workshop notebook filled with sketches, photographs, fabrication sequences, and observations to help me understand unfamiliar tools and materials.",
          {group: "woodworking-notebook", blocks: [
            {figure: ["assets/woodworking/woodworking-notes-layout.webp", "Handwritten notes and sketches about layout, joinery, and materials.", "Notes on material properties, layout planning, and joinery."], enlarge: true},
            {figure: ["assets/woodworking/woodworking-notes-routing.webp", "Handwritten routing notes with diagrams and workshop photographs.", "Sketches and observations on routing techniques and tool operation."], enlarge: true}
          ]}
        ]],
        ["Reflection", [
          "Coming from an engineering background, I often focused on whether something worked. Spending time in the industrial design workshop made me appreciate how small details, from edge profiles to surface finishes, could change the way an object looks and feels.",
          "Beyond woodworking, this course introduced me to people and perspectives outside my own department. Through these connections, I came across an opportunity to join neXus — and perhaps gained the courage to give it a try.",
          "Looking back, a course I took simply out of curiosity became the beginning of a much broader exploration of engineering and design."
        ]],
        ["What's Next", [{projectLink: "nexus", text: "Exploring the intersection of engineering and industrial design.", label: "Explore neXus →"}]]
      ]
    }
  ]
};
