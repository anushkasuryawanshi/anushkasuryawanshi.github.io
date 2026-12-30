const hero = document.getElementById("hero");
const projectsRow = document.getElementById("projectsRow");
const modalLayer = document.getElementById("projectModalLayer");
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalImages = document.getElementById("modalImages");
const modalKicker = document.getElementById("modalKicker");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalIndex = document.getElementById("modalIndex");
const modalDiscipline = document.getElementById("modalDiscipline");
const modalMeta = document.getElementById("modalMeta");

const projectData = {
  toru: {
    accent: "#ef1b13",
    index: "01 / Overview",
    kicker: "Ambient object / Toru",
    title: "Most homes are lit for visibility, not for moments.",
    paragraphs: [
      "Late dinners, quiet conversations, reading before bed, or simply sitting with a cup of tea often happen under bright overhead lights designed for tasks rather than atmosphere. The result is a space that feels illuminated, but not comfortable.",
      "TORU was created to change that. Its soft, downward glow creates a gentle pool of light that accompanies a moment rather than dominating it. TORU is not designed to light a room. It is designed to shape a moment."
    ],
    lead: "TORU was created to change that.",
    discipline: "Industrial design",
    meta: "2024",
    images: [
      { src: "assets/toru-hero.png", alt: "Toru ambient lamp glowing against a dark background", caption: "Toru / Ambient light study" },
      {
        src: "assets/toru-design-intent.jpg",
        alt: "Toru lamp glowing softly on a bedside table while someone reads in bed",
        caption: "Toru / Design intent",
        copy: {
          index: "02 / Design Intent",
          kicker: "Design Intent",
          title: "Shaping light, not the room.",
          paragraphs: [
            "The broad floating cap shields the light source from direct view, while the translucent ribbed diffuser gently scatters light to reduce glare and create a warm, comfortable glow."
          ],
          discipline: "Industrial design",
          meta: "Design intent"
        }
      },
      {
        src: "assets/toru-prototype-outcome.png",
        alt: "Final Toru prototype glowing warmly against an orange background",
        caption: "Toru / Prototype and outcome",
        copy: {
          index: "03 / PROTOTYPE & OUTCOME",
          kicker: "Prototype & Outcome",
          title: "From concept to prototype.",
          paragraphs: [
            "TORU evolved through iterative sketches, CAD modelling, 3D-printed prototypes, and lighting tests to refine its form, proportions, and light quality. The final prototype demonstrates how thoughtful interaction, materiality, and controlled illumination can transform a functional object into a calming everyday companion.",
            "TORU isn't designed to brighten a room. It's designed to make you want to stay in it."
          ],
          discipline: "Industrial design",
          meta: "Prototype outcome"
        }
      },
      {
        src: "assets/toru-lamp-breakdown.png",
        alt: "Technical line drawing breaking down the Toru lamp cap, LED module, body, and diffuser",
        caption: "Toru / Lamp breakdown",
        copy: {
          index: "04 / LAMP BREAKDOWN",
          kicker: "Lamp Breakdown",
          title: "A simple stack of hidden parts.",
          paragraphs: [
            "The lamp is broken into a concealed cap, LED module, matte white printed body, and translucent ribbed diffuser. Each layer supports the quiet exterior while managing light, electronics, and assembly."
          ],
          discipline: "Industrial design",
          meta: "Component breakdown"
        }
      },
      {
        src: "assets/toru-form-mechanism.png",
        alt: "Close-up of a hand pressing the top surface of the Toru lamp to switch it on",
        caption: "Toru / Form and mechanism",
        copy: {
          index: "05 / FORM & MECHANISM",
          kicker: "Form & Mechanism",
          title: "Integrated interaction. Minimal construction.",
          paragraphs: [
            "A gentle press-to-toggle mechanism on the top surface switches the lamp on or off, eliminating external switches and maintaining a seamless form. The lamp is constructed from 3D-printed components with a frosted ribbed translucent diffuser to soften the light and an opaque upper housing that conceals the electronics. The modular construction simplifies assembly while maintaining a clean, uninterrupted silhouette."
          ],
          discipline: "Industrial design",
          meta: "Form & mechanism"
        }
      }
    ]
  },
  earthy: {
    accent: "#647d8f",
    index: "01 / Overview",
    kicker: "Luxury wellness / Earthy",
    title: "Reimagining how water is experienced in the home.",
    paragraphs: [
      "Earthy is a luxury wellness water purifier brand reimagining how water is experienced in the home. I contributed to the development of the brand identity while leading the design of key product touchpoints, including product branding, packaging, and the user manual.",
      "Spanning packaging structure, visual language, 3D visualisation, and imagery, my work focused on creating a cohesive product experience that balanced functionality, premium perception, and a refined unboxing journey.",
      "ROLE Brand Identity • Product Branding • Packaging Design • User Manual • 3D Visualisation • Product Imagery"
    ],
    lead: "ROLE",
    discipline: "Product experience",
    meta: "Earthy",
    images: [
      { src: "assets/earthy-hero.png", alt: "Earthy luxury water purifier in a dark studio setting", caption: "Earthy / Product visualisation" },
      {
        src: "assets/earthy-brand-logo.png",
        alt: "Earthy logo centered on a deep green background",
        caption: "Earthy / Brand system",
        copy: {
          index: "02 / BRAND SYSTEM",
          kicker: "Brand System",
          title: "Building a premium visual language.",
          paragraphs: [
            "The identity was developed around clarity, precision, and calm—qualities reflected across the logo, typography, colour palette, iconography, and product graphics. Every element was designed to communicate wellness without relying on conventional healthcare aesthetics."
          ],
          discipline: "Product experience",
          meta: "Brand system"
        }
      },
      {
        src: "assets/earthy-user-manual.gif",
        alt: "Animated sequence of Earthy user manual spreads showing specifications, diagrams, installation, and maintenance pages",
        caption: "Earthy / User manual",
        copy: {
          index: "03 / USER MANUAL",
          kicker: "User Manual",
          title: "Making technical information approachable.",
          paragraphs: [
            "A 30+ page user manual was designed to simplify installation, operation, and maintenance through a clear editorial system. Technical drawings, exploded views, schematics, UI walkthroughs, and specifications were organised into a hierarchy that balances engineering accuracy with readability."
          ],
          discipline: "Product experience",
          meta: "User manual"
        }
      },
      {
        src: "assets/earthy-package.gif",
        alt: "Animated Earthy packaging box opening sequence on a light studio background",
        caption: "Earthy / Packaging experience",
        copy: {
          index: "04 / PACKAGING EXPERIENCE",
          kicker: "Packaging Experience",
          title: "Packaging designed as an extension of the product.",
          paragraphs: [
            "The packaging was designed to carry the same premium experience beyond the product itself. Structural development, internal organisation, graphics, and opening sequence were considered together to create an intuitive unboxing while protecting the system during transport."
          ],
          discipline: "Product experience",
          meta: "Packaging experience"
        }
      },
      {
        src: "assets/earthy-brand-system.gif",
        alt: "Animated sequence of Earthy product visualisations shown one by one",
        caption: "Earthy / Product visualisation",
        copy: {
          index: "05 / PRODUCT VISUALISATION",
          kicker: "Product Visualisation",
          title: "Visualising the product before production.",
          paragraphs: [
            "High-fidelity 3D visualisations were created to communicate material finishes, lighting, and product form throughout development. These renders supported internal reviews while establishing a premium visual language for presentations and marketing.",
            "Earthy demonstrates how branding, packaging, documentation, and visualisation can work together to transform a functional appliance into a refined product experience."
          ],
          discipline: "Product experience",
          meta: "Product visualisation"
        }
      }
    ]
  },
  frame: {
    accent: "#69696e",
    kicker: "Hospitality brochure / The Frame",
    title: "A building conceived as a frame, translated into print.",
    paragraphs: [
      "The Frame is a brochure for Pooja Crafted Homes' hospitality collaboration with JW Marriott. As part of the design team, I worked on the brochure cover, helping develop its layered construction and print production strategy. The building itself acts as a frame—filtering light, views, and movement—and the cover translates this concept into a tactile visual language through depth, layering, and material expression."
    ],
    discipline: "Print production",
    meta: "The Frame",
    images: [
      { src: "assets/frame-hero.png", alt: "Layered black paper construction created for The Frame brochure cover", caption: "The Frame / Layered cover construction" },
      {
        src: "assets/frame-architecture.png",
        alt: "The Frame building facade with layered architectural grid",
        caption: "The Frame / Architecture as the graphic system",
        copy: {
          index: "02 / ARCHITECTURE AS THE GRAPHIC SYSTEM",
          kicker: "Translating the building into a tactile graphic language.",
          title: "From architecture to print.",
          paragraphs: [
            "The brochure cover wasn't designed as an illustration of the building—it was developed from its architectural language. The façade's layered geometry, framed openings, and changing depth informed a print system that translated light, shadow, and perspective into a physical object."
          ],
          discipline: "Print production",
          meta: "The Frame"
        }
      },
      {
        src: "assets/frame-facade-deconstruction.gif",
        alt: "Animated facade deconstruction explorations for The Frame cover artwork",
        caption: "The Frame / Deconstructing the facade",
        copy: {
          index: "03 / DECONSTRUCTING THE FACADE",
          kicker: "Deconstructing the facade",
          title: "Breaking the façade into layers.",
          paragraphs: [
            "The architectural elevation was simplified into a series of abstract graphic elements. Each layer was refined to preserve the rhythm of the façade while remaining manufacturable through print production."
          ],
          discipline: "Print production",
          meta: "The Frame"
        }
      },
      {
        src: "assets/frame-print-construction-layout.png",
        alt: "Layered print construction diagram for The Frame cover showing Met PET, black cutout, debossed layer, and final artwork",
        caption: "The Frame / Print construction",
        copy: {
          index: "04 / PRINT CONSTRUCTION",
          kicker: "Print Construction",
          title: "Designing for production.",
          paragraphs: [
            "Rather than relying on a single printed surface, the cover was developed as a layered construction. Material thicknesses, registration, assembly, and production tolerances were considered to create depth while remaining practical for fabrication."
          ],
          discipline: "Print production",
          meta: "The Frame"
        }
      },
      {
        src: "assets/frame-cover.png",
        alt: "Finished black Frame brochure cover photographed on a textured light surface",
        caption: "The Frame / Prototyping",
        copy: {
          index: "05 / PROTOTYPING",
          kicker: "Prototyping",
          title: "Iterating through prototypes.",
          paragraphs: [
            "Multiple prototypes were produced to evaluate depth, spacing, shadow behaviour, and assembly. Small adjustments to layer thickness and positioning significantly affected how the cover responded to light."
          ],
          discipline: "Print production",
          meta: "The Frame"
        }
      },
      {
        src: "assets/frame-final-object.png",
        alt: "The Frame brochure cover casting architectural light and shadow",
        caption: "The Frame / Final object",
        copy: {
          index: "06 / FINAL OBJECT",
          kicker: "Final Object",
          title: "A brochure that behaves like architecture.",
          paragraphs: [
            "The finished cover transforms a printed brochure into a tactile object. Light passes through the layered construction much like it does through the building itself, reinforcing the project's architectural identity before a single page is turned."
          ],
          discipline: "Print production",
          meta: "The Frame"
        }
      }
    ]
  },
  skate: {
    accent: "#c6752c",
    index: "01 / Overview",
    kicker: "Research / Skate",
    title: "A design exploration of skateboarding culture, mobility, and product mechanics.",
    paragraphs: [
      "Skate is a design exploration of skateboarding culture, mobility, and product mechanics. The project involved researching the history and lifestyle of skating, studying and refining skateboard components to enhance ride quality, and ultimately designing and branding a skateboard that encourages skating as a fun and alternative mode of urban transport."
    ],
    discipline: "Industrial design",
    meta: "Research / Play",
    images: [
      { src: "assets/project-skate.png", alt: "Skate board industrial design study", caption: "Skate / Industrial design study" },
      {
        src: "assets/skate-research.png",
        alt: "Skateboard rider standing on a board during skate research",
        caption: "Skate / Research foundation",
        copy: {
          index: "02 / Research",
          kicker: "Research",
          title: "Understanding the culture before redesigning the product.",
          paragraphs: [
            "The project combined research into skateboarding history, riding behaviour, urban commuting, and board anatomy to identify opportunities that could make skating smoother, more intuitive, and more accessible for everyday users."
          ],
          bullets: [
            "Urban mobility",
            "Skate culture",
            "Board mechanics",
            "Rider ergonomics"
          ],
          discipline: "Industrial design",
          meta: "Research"
        }
      },
      {
        src: "assets/skate-design-direction.png",
        alt: "Exploded skateboard assembly render showing the deck, trucks, wheel, screws, nuts, and bearings",
        caption: "Skate / Design direction",
        copy: {
          index: "03 / Design Direction",
          kicker: "Design Direction",
          title: "A compact cruiser for everyday streets.",
          paragraphs: [
            "The final concept focused on creating a stable cruiser board designed for short urban journeys. Every proportion and component was considered to improve confidence, manoeuvrability, and ride comfort without losing the playful identity of skateboarding."
          ],
          discipline: "Industrial design",
          meta: "Design direction"
        }
      },
      {
        src: "assets/skate-engineering.png",
        alt: "Exploded skateboard assembly showing deck, trucks, axles, wheels, and hardware",
        caption: "Skate / Engineering",
        copy: {
          index: "04 / Engineering",
          kicker: "Engineering",
          title: "Component studies before assembly.",
          paragraphs: [
            "The board was modelled in Fusion 360, allowing each component to be studied individually before assembly. Particular attention was given to truck geometry, wheel placement, and construction to better understand how individual parts influence ride quality."
          ],
          discipline: "Industrial design",
          meta: "Engineering"
        }
      },
      {
        src: "assets/skate-prototype.png",
        alt: "Black and white collage showing skateboard prototype fabrication steps",
        caption: "Skate / Prototype",
        copy: {
          index: "05 / Prototype",
          kicker: "Prototype",
          title: "From CAD to physical prototype.",
          paragraphs: [
            "The final prototype was fabricated using plywood and assembled by hand through cutting, shaping, sanding, drilling, and finishing. Building the board offered valuable insight into manufacturing tolerances, material behaviour, and assembly."
          ],
          discipline: "Industrial design",
          meta: "Prototype"
        }
      },
      {
        src: "assets/skate-outcome.png",
        alt: "Black and white sequence of a skateboard rider moving across an indoor floor",
        caption: "Skate / Outcome",
        copy: {
          index: "06 / Outcome",
          kicker: "Outcome",
          title: "More than a skateboard.",
          paragraphs: [
            "The project became an exploration of mobility, culture, and product engineering. By combining research with hands-on prototyping, it demonstrated how thoughtful design can encourage sustainable movement while making everyday commuting more enjoyable."
          ],
          discipline: "Industrial design",
          meta: "Outcome"
        }
      }
    ]
  },
  neoconda: {
    accent: "#168f52",
    index: "01 / Overview",
    kicker: "Digital design / Neoconda",
    title: "Translating a wireless security tool into an immersive launch site.",
    paragraphs: [
      "Neoconda is a pocket-sized multi-tool designed for wireless security testing. For its launch website, I helped translate a highly technical product into a clear, immersive digital experience.",
      "My work spanned early wireframing, 3D asset refinement, rendering, and select interface design. I refined client-provided 3D models for web presentation, improving materials, lighting, reflections, and overall realism so the device could carry the site visually.",
      "The final website paired a polished technical aesthetic with focused product storytelling and received an Awwwards mention."
    ],
    links: [
      { label: "View Live Site", href: "https://neoconda.com" }
    ],
    discipline: "Digital design",
    meta: "",
    images: [
      { src: "assets/project-neoconda-hero.png", alt: "Neoconda cybersecurity launch hero with device render", caption: "Neoconda / Digital design" },
      {
        src: "assets/neoconda-website-sequence.gif",
        alt: "Animated sequence of Neoconda launch website sections",
        caption: "Neoconda / Interface system",
        copy: {
          index: "02 / INTERFACE SYSTEM",
          kicker: "Interface System",
          title: "Designing a clear digital experience.",
          paragraphs: [
            "The interface direction balanced dense technical information with a cinematic product narrative. Section layouts, device renders, and screen-based UI moments were composed to explain the product's capabilities while keeping the path toward waitlist sign-ups direct."
          ],
          discipline: "Digital design",
          meta: ""
        }
      }
    ]
  },
  aidapt: {
    accent: "#0748a3",
    index: "01 / Overview",
    kicker: "AIDapt / iOS app concept",
    title: "Coordinating local aid during disasters.",
    paragraphs: [
      "When a disaster disrupts everyday services, AIDapt gives neighbors one place to ask for urgent supplies, find skilled volunteers, and follow help through delivery.",
      "I worked on the UI and UX for this iOS concept, developed to help an international client seek funding."
    ],
    discipline: "UI / UX Design",
    meta: "Funding concept",
    images: [
      { templateId: "aidapt-overview", caption: "AIDapt home dashboard" },
      {
        templateId: "aidapt-request",
        caption: "Meena’s item request",
        copy: {
          index: "02 / Core journey",
          kicker: "Requesting supplies",
          title: "From an urgent request to a confirmed delivery.",
          paragraphs: [
            "In the concept scenario, Meena needs insulin. She specifies the item, urgency, and delivery location before broadcasting her request.",
            "James accepts the request. Meena can see who is coming, follow his route, and see when the request has been fulfilled."
          ]
        }
      },
      {
        templateId: "aidapt-request-map",
        editSlot: 4,
        caption: "Volunteer view / Active Requests map",
        copy: {
          index: "03 / Active Requests map",
          kicker: "Volunteer discovery",
          title: "See where help is needed.",
          paragraphs: [
            "Volunteers can scan nearby requests in a drawer while keeping the map in view. Filters for food, medicine, and shelter help narrow the list to needs they can respond to.",
            "After choosing a request, volunteers can preview the route and estimated travel time."
          ]
        }
      },
      {
        templateId: "aidapt-mesh",
        editSlot: 2,
        caption: "Switching to Bluetooth Mesh Mode",
        copy: {
          index: "04 / Connectivity",
          kicker: "Mesh Mode",
          title: "Keeping neighbors connected during an outage.",
          paragraphs: [
            "The design explores using Bluetooth mesh to relay aid requests between nearby devices when internet access is disrupted. An activation message explains the change, and a dashboard indicator keeps the current mode visible."
          ]
        }
      },
      {
        templateId: "aidapt-resources",
        editSlot: 3,
        caption: "Finding volunteers and supplies nearby",
        copy: {
          index: "05 / Local resources",
          kicker: "Skills and supplies",
          title: "See what help is available nearby.",
          paragraphs: [
            "The Skill Bank lets residents browse local volunteers by skill, with distance and reviews to help them choose whom to contact.",
            "MarkAID Place gives people and local businesses a way to list essentials for free or for sale, with pickup and delivery options."
          ]
        }
      }
    ]
  },
  walkway: {
    accent: "#2f8f79",
    kicker: "Spatial graphics / Leonor's Egeria",
    title: "Transforming the visitor pathway into an introduction to the brand.",
    paragraphs: [
      "For Leonor's Egeria, I contributed to the design of the project's external branding, including the arrival canopy and site wrap. Moving beyond a flat printed surface, the canopy was developed as a layered installation using acrylic and sunboard elements that projected from the structure to create depth and hierarchy.",
      "The design communicated the project's amenities, facilities, and key differentiators through a more engaging spatial experience, transforming the visitor pathway into an introduction to the brand."
    ],
    discipline: "Spatial graphics / Installation",
    meta: "Leonor's Egeria",
    images: [
      { src: "assets/walkway-hero.png", alt: "Leonor's Egeria arrival canopy and layered site wrap graphics", caption: "Leonor's Egeria / Arrival canopy and site wrap" },
      { src: "assets/project-walkway.png", alt: "Walkway canopy graphics", caption: "Walkway Canopy / Layered spatial branding" }
    ]
  },
  chair: {
    accent: "#795139",
    index: "01 / Overview",
    kicker: "Furniture study / Chandigarh Chair",
    title: "A material and construction study of the iconic Chandigarh Chair.",
    paragraphs: [
      "The project involved accurately reproducing the chair to understand its dimensions, joinery, section profiles, and structural geometry. Through machining, hand-finishing, and assembly, I studied how wood grain, material thickness, tolerances, and joint detailing influence strength, ergonomics, and visual lightness."
    ],
    discipline: "Furniture construction",
    meta: "Material study",
    images: [
      { src: "assets/chair-hero.png", alt: "Reproduction of the Chandigarh Chair against a soft studio backdrop", caption: "Chandigarh Chair / Completed study" },
      {
        src: "assets/chair-construction.png",
        alt: "Illustrated Chandigarh Chair joinery diagram with labelled construction details",
        caption: "Chandigarh Chair / Construction study",
        copy: {
          index: "02 / UNDERSTANDING THE CONSTRUCTION",
          kicker: "Understanding the Construction",
          title: "Breaking down an icon.",
          paragraphs: [
            "The chair was reverse-engineered into individual components to study its structural logic. Orthographic drawings, dimensions, and traditional woodworking joints informed the fabrication process before machining began."
          ],
          discipline: "Furniture construction",
          meta: "Construction study"
        }
      },
      {
        src: "assets/chair-making.png",
        alt: "Black and white collage showing Chandigarh Chair woodworking and assembly process",
        caption: "Chandigarh Chair / Making",
        copy: {
          index: "03 / MAKING",
          kicker: "Making",
          title: "Traditional woodworking at full scale.",
          paragraphs: [
            "Every component was machined, hand-finished, assembled, and sanded using workshop tools before applying the final finish. The woven cane seat and backrest were completed using traditional hand caning techniques."
          ],
          discipline: "Furniture construction",
          meta: "Making"
        }
      },
      {
        src: "assets/chair-final-outcome-color.png",
        alt: "Person seated in the finished Chandigarh Chair prototype in a warm color outdoor scene",
        caption: "Chandigarh Chair / Final outcome",
        copy: {
          index: "04 / FINAL OUTCOME",
          kicker: "Final Outcome",
          title: "A lesson in precision.",
          paragraphs: [
            "The completed 1:1 prototype faithfully captures the proportions, materiality, and construction of the original Chandigarh Chair while deepening my understanding of furniture manufacturing, tolerances, and craft-led design."
          ],
          discipline: "Furniture construction",
          meta: "Final outcome"
        }
      }
    ]
  },
  retrace: {
    accent: "#4d705b",
    index: "01 / Overview",
    kicker: "Presentation object / Retrace",
    title: "A custom birch plywood box for a pioneering low-carbon community.",
    paragraphs: [
      "For Retrace, a pioneering low-carbon housing community in India, I was part of the team that designed a custom birch plywood box to package the project’s coffee table book and supplemental pamphlets. My work included 3D modelling and prototyping of the box, exploring opening mechanisms and interaction details to create a seamless and intuitive unboxing experience.",
      "Drawing from the materiality and architectural language of the homes, the design combined exposed grain, concealed hinges, and softly rounded edges to create a refined, understated object. I also contributed to the creative direction of the product and publication photography, helping elevate the publication into a collectible expression of the brand."
    ],
    discipline: "Packaging / Product direction",
    meta: "2025",
    images: [
      { src: "assets/project-retrace.jpg", alt: "Retrace coffee table book and custom birch plywood presentation box", caption: "Retrace / Birch plywood presentation box" },
      {
        src: "assets/retrace-design-development.gif",
        alt: "Animated design development views showing the Retrace box hinge and flap construction",
        caption: "Retrace / Design development",
        copy: {
          index: "02 / DESIGN DEVELOPMENT",
          kicker: "Design Development",
          title: "Exploring mechanisms and construction.",
          paragraphs: [
            "My work centred on studying concealed hinge solutions and alternative opening mechanisms that would preserve the uninterrupted plywood surfaces. Multiple concepts were modelled in CAD and evaluated through rapid prototypes, with several construction directions explored before arriving at the final design."
          ],
          discipline: "Packaging / Product direction",
          meta: "Design development"
        }
      },
      {
        src: "assets/retrace-material-detail.png",
        alt: "Open Retrace birch plywood presentation box holding the green coffee table book",
        caption: "Retrace / Material and detail",
        copy: {
          index: "03 / MATERIAL & DETAIL",
          kicker: "Material & Detail",
          title: "Refining the object.",
          paragraphs: [
            "The final box combines birch plywood, concealed hinges, rounded edges, and leather pull tabs to create a restrained, tactile object. Particular attention was given to maintaining clean exterior surfaces while ensuring smooth opening and reliable construction."
          ],
          discipline: "Packaging / Product direction",
          meta: "Material detail"
        }
      },
      {
        src: "assets/retrace-outcome.jpg",
        alt: "Retrace coffee table book displayed in front of a custom birch plywood presentation box",
        caption: "Retrace / Outcome",
        copy: {
          index: "04 / OUTCOME",
          kicker: "Outcome",
          title: "Presenting the brand as an object.",
          paragraphs: [
            "I also contributed to the creative direction of the product and publication photography, helping position the presentation box as a collectible brand object rather than simply packaging for printed material."
          ],
          discipline: "Packaging / Product direction",
          meta: "Outcome"
        }
      }
    ]
  }
};

let ticking = false;
let lastFocusedElement = null;
let activeProject = null;
let activeProjectId = null;
let activeModalCopyIndex = -1;
const textEditsKey = "portfolioProjectTextEdits";
const textEdits = JSON.parse(window.localStorage.getItem(textEditsKey) || "{}");

function updateContrast(scrollY) {
  const nav = document.getElementById("topNav");
  document.body.classList.toggle("light-mode", scrollY >= hero.offsetHeight - nav.offsetHeight - 20);
}

function updateScrollEffects() {
  const scrollY = window.scrollY;

  updateContrast(scrollY);

  ticking = false;
}

function createProjectFigure(image, index, projectId = "") {
  const figure = document.createElement("figure");
  figure.className = `project-modal__figure${index === 0 ? " project-modal__figure--hero" : ""}${projectId ? ` project-modal__figure--${projectId}-${index}` : ""}`;
  figure.dataset.index = index;

  if (image.templateId) {
    figure.append(document.getElementById(image.templateId).content.cloneNode(true));
  } else if (image.src) {
    const img = document.createElement("img");
    img.src = image.src;
    img.alt = image.alt;
    figure.append(img);
  } else {
    figure.classList.add("project-modal__figure--placeholder");

    const placeholder = document.createElement("div");
    placeholder.className = "project-modal__placeholder";
    placeholder.textContent = image.placeholder || "Image space reserved";
    figure.append(placeholder);
  }

  const caption = document.createElement("figcaption");
  caption.className = "project-modal__caption";
  caption.textContent = image.caption;

  figure.append(caption);
  return figure;
}

function getEditKey(projectId, index) {
  const image = activeProject?.images[index];
  return `${projectId}:${image?.src || (image?.editSlot ?? index)}`;
}

function renderProjectText(project, copy = project, index = 0) {
  const savedCopy = activeProjectId ? textEdits[getEditKey(activeProjectId, index)] : null;
  const hideMeta = activeProjectId === "neoconda";

  const defaultIndex = copy.index || project.index || "01 / Overview";
  const editSlot = project.images[index]?.editSlot;
  const previousDefaultIndex = editSlot === undefined
    ? defaultIndex
    : defaultIndex.replace(/^\d+/, String(editSlot + 1).padStart(2, "0"));
  const savedIndex = savedCopy?.index;
  modalIndex.textContent = savedIndex && savedIndex !== previousDefaultIndex ? savedIndex : defaultIndex;
  modalKicker.textContent = savedCopy?.kicker || copy.kicker || project.kicker;
  modalTitle.textContent = savedCopy?.title || copy.title || project.title;
  modalDiscipline.textContent = savedCopy?.discipline || copy.discipline || project.discipline;
  modalMeta.textContent = hideMeta ? "" : savedCopy?.meta || copy.meta || project.meta;

  const paragraphs = copy.paragraphs || project.paragraphs;
  modalBody.replaceChildren();
  modalBody.classList.toggle("is-single", paragraphs.length === 1);

  if (savedCopy?.bodyHtml) {
    modalBody.innerHTML = savedCopy.bodyHtml;
  } else {
    paragraphs.forEach((text) => {
      const paragraph = document.createElement("p");
      const lead = copy.lead || project.lead;

      if (lead && text.startsWith(lead)) {
        const strong = document.createElement("strong");
        strong.textContent = lead;
        paragraph.append(strong, document.createTextNode(text.slice(lead.length)));
      } else {
        paragraph.textContent = text;
      }

      modalBody.append(paragraph);
    });
  }

  if (!savedCopy?.bodyHtml && copy.bullets?.length) {
    const list = document.createElement("ul");
    list.className = "project-modal__bullets";

    copy.bullets.forEach((item) => {
      const bullet = document.createElement("li");
      bullet.textContent = item;
      list.append(bullet);
    });

    modalBody.append(list);
  }

  if (!savedCopy?.bodyHtml && copy.links?.length) {
    const links = document.createElement("div");
    links.className = "project-modal__links";

    copy.links.forEach((item) => {
      const link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label;
      link.target = "_blank";
      link.rel = "noreferrer";
      links.append(link);
    });

    modalBody.append(links);
  }

}

function syncModalTextWithImage() {
  if (!activeProject) return;

  const figures = Array.from(modalImages.querySelectorAll(".project-modal__figure"));
  if (!figures.length) return;

  const containerTop = modalImages.getBoundingClientRect().top;
  const activeFigure = figures.reduce((closest, figure) => {
    const distance = Math.abs(figure.getBoundingClientRect().top - containerTop);
    return distance < closest.distance ? { figure, distance } : closest;
  }, { figure: figures[0], distance: Infinity }).figure;

  const index = Number(activeFigure.dataset.index);
  if (index === activeModalCopyIndex) return;

  activeModalCopyIndex = index;
  renderProjectText(activeProject, activeProject.images[index]?.copy || activeProject, index);
}

function openProject(projectId, trigger) {
  const project = projectData[projectId];
  if (!project) return;

  lastFocusedElement = trigger;
  activeProject = project;
  activeProjectId = projectId;
  activeModalCopyIndex = -1;
  modalDiscipline.textContent = project.discipline;
  modalMeta.textContent = project.meta;
  modal.style.setProperty("--project-accent", project.accent);
  modal.classList.toggle("project-modal--aidapt", projectId === "aidapt");

  modalImages.replaceChildren(...project.images.map((image, index) => createProjectFigure(image, index, projectId)));
  modalImages.classList.toggle("project-modal__images--short", project.images.length <= 2);
  modalImages.scrollTop = 0;
  syncModalTextWithImage();
  modalLayer.classList.add("is-open");
  modalLayer.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeProject() {
  modalLayer.classList.remove("is-open");
  modalLayer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  activeProject = null;
  activeProjectId = null;
  activeModalCopyIndex = -1;
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll("#projectsRow [data-project]").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    openProject(card.dataset.project, card);
  });
});

modalClose.addEventListener("click", closeProject);

modalLayer.addEventListener("click", (event) => {
  if (event.target === modalLayer) closeProject();
});

modalImages.addEventListener("scroll", syncModalTextWithImage);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalLayer.classList.contains("is-open")) {
    closeProject();
  }

  if (event.key === "Tab" && modalLayer.classList.contains("is-open")) {
    const focusable = [modalImages, ...modalBody.querySelectorAll("a[href]"), modalClose];
    const currentIndex = focusable.indexOf(document.activeElement);
    if (currentIndex === -1) return;
    if (event.shiftKey && currentIndex <= 0) {
      event.preventDefault();
      modalClose.focus();
    } else if (!event.shiftKey && currentIndex === focusable.length - 1) {
      event.preventDefault();
      modalImages.focus();
    }
  }
});

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(updateScrollEffects);
    ticking = true;
  }
});

window.addEventListener("resize", updateScrollEffects);
window.addEventListener("load", updateScrollEffects);

updateScrollEffects();

(() => {
  const title = document.querySelector(".hero-name");
  const name = title.textContent;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  title.setAttribute("aria-label", name);
  const letters = [];
  let gesture = null;
  let selected = -1;
  let dx = 0, dy = 0, frame = 0, timer;

  title.replaceChildren(...Array.from(name, character => {
    if (character === " ") return document.createTextNode(" ");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "name-letter";
    button.tabIndex = letters.length ? -1 : 0;
    button.setAttribute("aria-label", "Catch " + character);
    const ink = document.createElement("span");
    ink.textContent = character;
    button.append(ink);
    letters.push({button, ink, x: 0, y: 0});
    return button;
  }));

  function draw() {
    let moving = false;
    letters.forEach((letter, i) => {
      const distance = Math.abs(i - selected);
      const influence = Math.exp(-distance / 3.5);
      const follow = reduced.matches || distance === 0 && gesture ? 1 : 0.38 / (1 + distance * .11);
      const x = dx * influence, y = dy * influence;
      letter.x += (x - letter.x) * follow;
      letter.y += (y - letter.y) * follow;
      moving ||= Math.abs(x - letter.x) + Math.abs(y - letter.y) > .12;
      letter.ink.style.transform = `translate(${letter.x}px, ${letter.y}px)`;
    });
    frame = moving ? requestAnimationFrame(draw) : 0;
    if (!moving && !gesture && !dx && !dy) {
      title.classList.remove("caught");
      letters.forEach(letter => { letter.ink.style.transform = ""; });
    }
  }

  function aim(x, y) {
    dx = x; dy = y;
    if (!frame) draw();
  }

  function release() {
    gesture = null;
    aim(0, 0);
  }

  letters.forEach(({button}, index) => {
    button.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0) return;
      clearTimeout(timer);
      selected = index;
      gesture = {id:event.pointerId, x:event.clientX, y:event.clientY};
      button.setPointerCapture(event.pointerId);
      title.classList.add("caught");
      aim(0, -8);
    });
    button.addEventListener("pointermove", event => {
      if (event.pointerId !== gesture?.id) return;
      aim(66 * Math.tanh((event.clientX - gesture.x) / 66),
          -8 + 32 * Math.tanh((event.clientY - gesture.y) / 32));
    });
    button.addEventListener("lostpointercapture", release);
    button.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      letters[(index + (event.key === "ArrowLeft" ? -1 : 1) + letters.length) % letters.length].button.focus();
    });
    button.addEventListener("focus", () => letters.forEach(letter => {
      letter.button.tabIndex = letter.button === button ? 0 : -1;
    }));
    button.addEventListener("click", event => {
      if (event.detail || gesture) return;
      clearTimeout(timer);
      selected = index;
      title.classList.add("caught");
      aim(14, -17);
      timer = setTimeout(release, 420);
    });
  });
})();

(() => {
  const canvas = hero.querySelector(".hero-contours");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let aimX = 0, aimY = 0, driftX = 0, driftY = 0, frame = 0;
  let width, height;

  function draw() {
    frame = 0;
    driftX += (aimX - driftX) * .14;
    driftY += (aimY - driftY) * .14;
    ctx.clearRect(0, 0, width, height);
    const rows = width < 600 ? 9 : 15;
    for (let row = 0; row < rows; row++) {
      const t = row / (rows - 1);
      ctx.beginPath();
      ctx.moveTo(-12, height * (.07 + t * .20));
      ctx.bezierCurveTo(width * (.19 + t * .04) + driftX, height * (.53 + t * .13) + driftY,
        width * .40, -height * (.23 + t * .08), width * .70, -25);
      ctx.moveTo(width * .24, height + 24);
      ctx.bezierCurveTo(width * .58 + driftX, height * (.98 - t * .18) + driftY,
        width * .83, height * (.98 + t * .16), width + 12, height * (.52 + t * .24));
      ctx.strokeStyle = 'rgba(222,218,204,' + (.09 + .15 * Math.sin(Math.PI * t)) + ')';
      ctx.stroke();
    }
    if (Math.abs(aimX - driftX) + Math.abs(aimY - driftY) > .15) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function reset() {
    aimX = aimY = 0;
    if (reduced.matches) driftX = driftY = 0;
    schedule();
  }

  new ResizeObserver(() => {
    width = hero.clientWidth;
    height = hero.clientHeight;
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    schedule();
  }).observe(hero);
  hero.addEventListener("pointermove", event => {
    if (reduced.matches) return;
    const rect = hero.getBoundingClientRect();
    aimX = (event.clientX - rect.left - width / 2) * .12;
    aimY = (event.clientY - rect.top - height / 2) * .16;
    schedule();
  });
  hero.addEventListener("pointerleave", reset);
  hero.addEventListener("pointercancel", reset);
  reduced.addEventListener("change", reset);
})();
