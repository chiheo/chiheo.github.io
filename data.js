window.SITE = {
  name: "Yu-Yi Wei",
  email: "", cv: "", // Public email and CV file path or URL
  photo: "", photoAlt: "", awards: "", activities: "",
  github: "https://github.com/chiheo",
  school: "National Cheng Kung University",
  major: "Engineering Science",
  // One-line positioning statement under the homepage greeting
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
        ["Team", "<b>Yu-Yi Wei</b> · Li-Cheng Tseng · Cheng-Wei Lin"],
        ["Status", "In Progress"]
      ],
      roleItems: ["Concept development and sketching", "Sensor circuit prototyping", "Sensor testing and calibration", "Hardware integration"],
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
      slug: "maze", title: "ML-Agents Maze", category: "Reinforcement learning", status: "Core Study Completed",
      projectType: "Self-initiated Research Project", startDate: "2026-01", endDate: "2026-09",
      caseStudyClass: "maze-study",
      summary: "How much of a maze does an agent need to see? We compared six ways of sensing the same environment and tested the trained agents on 200 unseen mazes.",
      tagline: "Exploring Perception and Learning in Autonomous Navigation",
      facts: [
        ["Duration", "Jan – Sep 2026"],
        ["Type", "Self-initiated Research Project"],
        ["Team Members", "Guang-Chen Tai, <b>Yu-Yi Wei</b>, Yi-Wen Hu"],
        ["Faculty Advisor", "Shih-Yeh Chen"],
        ["Tools", "Unity, ML-Agents, C#, Python"],
        ["Status", "Core Study Completed"]
      ],
      heroVideo: {
        src: "assets/maze/mazevideo.mp4",
        poster: "assets/maze/mazevideo-poster.webp",
        alt: "An overhead view of a Unity maze with the agent and a green goal",
        caption: "An agent navigating a procedurally generated maze in Unity.",
        width: 638, height: 632, autoplayLoop: true, afterFacts: true
      },
      sections: [
        ["Overview", [
          "ML-Agents Maze is a self-initiated research project exploring how different sensory inputs and training strategies influence an agent's ability to navigate unfamiliar environments.",
          "Interested in combining machine learning with games and simulations, we started by reproducing and extending an existing maze navigation study. We built a Unity-based experimental environment to compare sensor configurations, investigate curriculum learning, and evaluate navigation performance on unseen mazes.",
          "> How does what an agent perceives affect how it learns and navigates?"
        ]],
        ["My Contribution", [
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
            {figure: ["assets/maze/fig1a_maze_overview.png", "Unity maze with the start at bottom left and goal at top right", "The maze environment, with the agent starting at the bottom-left and the goal at the top-right."], enlarge: true},
            {figure: ["assets/maze/fig1b_camera_view.png", "Grayscale top-down observations from the camera sensor", "Top-down visual observation provided to the Camera agent."], enlarge: true}
          ]},
          {figure: ["assets/maze/fig2_parallel_environments.png", "Multiple Unity maze environments arranged in parallel", "Parallel maze environments used for training."], enlarge: true}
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
            {figure: ["assets/maze/fig5_tradeoff.png", "Scatter plot of success rate against path efficiency, labelled by sensor and curriculum condition", "Success rate versus path efficiency for twelve selected models evaluated on the same 200 unseen mazes."], enlarge: true}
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
      projectType: "Interdisciplinary Collaboration", startDate: "2025-07", endDate: "2026-06",
      role: "Sensors & web development",
      summary: "Our interdisciplinary team combined air, mist, light, sound and heat in a multisensory installation.",
      contribution: "I worked on sensor integration and contributed to the website.",
      editorial: true,
      tagline: "Bringing the Outdoors In",
      deck: "A modular multisensory exhibition system.",
      heroFigure: ["assets/nexus/nexus-hero.webp", "Five cylindrical sensory units on stepped display stands beside the neXus logo", "Product rendering of the five modular sensory units."],
      facts: [
        ["Timeline", "Jul 2025 – Jun 2026"],
        ["Team", "4 Designers, 2 Engineering Collaborators"],
        ["Tools", "ESP8266 · Wi-Fi · Electronic Circuits · Web Development"]
      ],
      roleIntro: "Hardware & Software Development",
      roleItems: [
        "Developed the light, wind, and mist modules, including component selection, circuit design, wiring, firmware development, and testing.",
        "Implemented Wi-Fi-based module control using ESP8266 microcontrollers.",
        "Collaborated on the web interface implementation, focusing on translating the designers' UI into a functional interface.",
        "Adapted power configurations and circuit layouts to fit the product enclosures."
      ],
      sections: [
        ["Overview", [
          "neXus brings outdoor experiences into indoor exhibitions through five modular sensory elements: light, sound, wind, mist, and heat. These modules can be freely arranged and controlled to recreate environmental conditions for different product scenarios.",
          "I joined the project out of curiosity after seeing an open call for engineering collaborators from industrial design students.",
          {youtube: ["Experience neXus", "https://youtu.be/7GYz3Rosn7U", "Bringing outdoor sensory experiences into indoor exhibitions."]}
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
          {youtube: ["From Digital Control to Physical Output", "https://youtube.com/shorts/8y3D0Uu9DdA", "Real-time control of the physical sensory modules."]},
          {youtube: ["Interface Design", "https://youtu.be/G5TC6oxMq54", "The team's interface design presentation."]}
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
        ], "assets/nexus/nexus-team.webp", "All six team members in front of the completed neXus exhibition installation", "Our cross-disciplinary team with the completed neXus installation."],
        ["Team Credits", [
          "<b>Industrial Design:</b> Pin-Yi Lin, Yu-Hsuan Chen, Ying-Ju Yu, Ying-Chi Lo",
          "<b>Engineering:</b> Li-Cheng Tseng, <b>Yu-Yi Wei</b>",
          "Product renderings and interface design materials are credited to the neXus team."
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
      slug: "medieval", title: "Medievil", category: "Game development", status: "Completed Prototype",
      projectType: "Coursework · Game Development", startDate: "2026-08", sideProject: true,
      caseStudyClass: "medievil-study",
      summary: "A team-built 2D survival game with a day–night cycle, hunger, monsters and pets.",
      tagline: "A medieval survival game built in two weeks.",
      heroVideo: {
        src: "assets/medievil/gameplay.mp4",
        poster: "assets/medievil/gameplay-poster.webp",
        alt: "Gameplay frame from Medievil",
        caption: "A glimpse into the world of Medievil."
      },
      tags: ["Python", "Pygame", "Game Development", "Rapid Prototyping"],
      facts: [
        ["Date", "August 2026"],
        ["Duration", "2 weeks"],
        ["Team", "<b>Yu-Yi Wei</b> · Kuan-Chi Lin · Yu-Hsiu Tai"],
        ["Status", "Completed Prototype"],
        ["Repository", '<a href="https://github.com/MiohitoKiri5474/PyGame-Medieval">GitHub ↗</a>']
      ],
      sections: [
        ["Overview", [
          "Medievil is a 2D medieval survival game developed by a team of three during an intensive two-week summer course, <em>Python Programming for Interactive Game Design</em>, at National Cheng Kung University.",
          "We wanted to create an engaging gameplay loop through resource management, survival challenges, and character interactions, encouraging players to keep progressing through the game."
        ]],
        ["Core Gameplay", [
          {heading: "Gather & Build", group: "medievil-gameplay", blocks: [
            "During the day, players assign tasks such as chopping wood, mining, gathering food, and construction. Characters finish their current tasks before picking up new ones, allowing players to continuously assign work and accumulate resources.",
            {figure: ["assets/medievil/daytime-tasks.png", "Daytime gameplay and task interface", "Assign tasks and gather resources during the day."], enlarge: true}
          ]},
          {heading: "Survive the Night", group: "medievil-gameplay", blocks: [
            "At night, the focus shifts from resource management to survival. Players face enemies and gain opportunities to upgrade after the nighttime battles, preparing for the next cycle.",
            {figure: ["assets/medievil/nighttime-survival.png", "Nighttime gameplay and survival interface", "Nighttime introduces enemies and survival challenges."], enlarge: true}
          ]},
          {heading: "Animal Companions", group: "medievil-gameplay medievil-animals", blocks: [
            "Players can tame animals, keep them in enclosures, or have them follow the characters who tamed them. These interactions add variety to the survival experience.",
            {figure: ["assets/medievil/animal-companions.png", "Animals and characters in the game world", "Tamed animals can follow characters or stay in enclosures."], enlarge: true}
          ]}
        ]],
        ["My Contribution", [{list: [
          "<b>Gameplay Programming:</b> Implemented gameplay features in Python and Pygame, including the enemy spawning system.",
          "<b>Gameplay Balancing:</b> Adjusted parameters such as nighttime enemy spawn timing to refine difficulty and pacing.",
          "<b>UI Design:</b> Worked on interface layouts and the organization of gameplay information.",
          "<b>Asset Organization:</b> Organized game assets for integration into the project.",
          "<b>Collaborative Development:</b> Used GitHub extensively to coordinate development within a three-person team."
        ]}]],
        ["From Prototype to Pitch", "At the end of the two-week course, we pitched our game and presented a live demo to an audience that included game industry professionals. We also showcased our playable prototype to attendees afterward."],
        ["Reflection", [
          "As my first Pygame project, Medievil challenged me to learn a new framework while developing a playable game within two weeks. Building on the GitHub collaboration experience I gained from Pizzalab, I became more comfortable with version control in a fast-paced team environment.",
          "I also learned to look beyond whether a feature worked: when enemies appear can influence the rhythm of a game, and the way information is arranged on screen can affect how easily players understand what is happening."
        ]],
        ["Future Exploration", [{heading: "What if every playthrough felt a little different?", group: "medievil-future", blocks: [
          "I would like to explore unexpected events and animal companions with distinct personalities, creating more varied interactions between players and the game world. LLM-powered dialogue is one possible direction for future development.",
          "I am curious about what makes players want to return to a familiar world and discover something new."
        ]}]]
      ]
    },
    {
      slug: "woodworking", title: "Woodworking", status: "Completed",
      projectType: "Individual Coursework", startDate: "2025-09", endDate: "2026-01",
      caseStudyClass: "woodworking-study", customEnding: true,
      summary: "A hands-on exploration of woodworking, craftsmanship, and the creative possibilities of making mistakes.",
      tagline: "Learning through materials, tools, and craftsmanship.",
      heroFigure: ["assets/woodworking/woodworking-bandsaw.webp", "Yu-Yi working with a bandsaw in the woodworking workshop."],
      facts: [
        ["Timeline", "Sep. 2025 – Jan. 2026"],
        ["Context", "Industrial Design Coursework, National Cheng Kung University"],
        ["Type", "Individual Coursework"],
        ["Status", "Completed"],
        ["Role", "Individual fabrication (instructor-provided designs)"]
      ],
      tags: ["Physical Fabrication", "Woodworking", "Joinery", "Craftsmanship"],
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
          ]}
        ]],
        ["Workshop Notebook", [
          "Throughout the semester, I kept a workshop notebook filled with sketches, photographs, fabrication sequences, and observations to help me understand unfamiliar tools and materials.",
          {group: "woodworking-notebook", blocks: [
            {figure: ["assets/woodworking/woodworking-notes-layout.webp", "Handwritten notes and sketches about layout, joinery, and materials.", "Notes on material properties, layout planning, and joinery."], enlarge: true},
            {figure: ["assets/woodworking/woodworking-notes-routing.webp", "Handwritten routing notes with diagrams and workshop photographs.", "Sketches and observations on routing techniques and tool operation."], enlarge: true}
          ]}
        ]],
        ["Beyond Functionality", [
          "Coming from an engineering background, I often focused on whether something worked. Spending time in the industrial design workshop made me appreciate how small details, from edge profiles to surface finishes, could change the way an object looks and feels.",
          "Beyond woodworking, this course introduced me to people and perspectives outside my own department. Through these connections, I came across an opportunity to join neXus — and perhaps gained the courage to give it a try.",
          "Looking back, a course I took simply out of curiosity became the beginning of a much broader exploration of engineering and design."
        ]],
        ["Where It Led Me Next", [{projectLink: "nexus", text: "Exploring the intersection of engineering and industrial design.", label: "Explore neXus →"}]]
      ]
    }
  ]
};
