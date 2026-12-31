import Layout from "@/components/Layout";
import { useLocation, useRoute } from "wouter";
import { useEffect, useRef } from "react";
import { type ProjectGalleryHandle } from "@/components/ProjectGallery";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n";
import { useProjects } from "@/hooks/useProjects";
import NotFound from "./NotFound";
import CaseStudyLayout from "@/components/CaseStudyLayout";

// This would typically come from a data file or API
const projectsData: Record<string, any> = {
  "theraneck-ecommerce": {
    title: "TheraNeck | E-commerce Product",
    subtitle: "E-commerce Validation & Conversion Smoke Test",
    year: "2026",
    client: "Self-Initiated",
    clientLogo: "/images/theraneck-gallery/theranecklogo.png",
    clientLogoClass: "h-13 rounded-xl dark:drop-shadow-[0_0_10px_rgba(255,255,255,0.38)]",
    primaryActionLabel: "View GitHub Repository",
    primaryActionHref: "https://github.com/omarabdulghani/TheraNeck",
    role: "UX/UI Designer, Conversion Strategist, Product Researcher, E-commerce Builder",
    description:
      "TheraNeck is a **self-initiated e-commerce validation project** created to gain hands-on experience in launching and testing a real digital product concept in a live environment.\n\nThe project focused on designing and building a **conversion-oriented storefront** for a wellness product while measuring genuine user demand before committing to a full operational launch.\n\nRather than approaching the work purely as a visual design exercise, the objective was to understand the broader mechanics of e-commerce, including **behavioural analytics, funnel performance, payment setup, demand validation, and early-stage growth experimentation**.\n\nTo enable **data-driven learning**, user behaviour across key CTAs and pages was tracked using privacy-focused analytics tooling, allowing real interaction signals to guide iteration.",
    challenge:
      "Transitioning from theoretical UX knowledge to a functioning e-commerce experiment introduced several practical challenges:\n\n- Designing a product experience that communicates **value and credibility within seconds**\n- Understanding **real purchase-intent behaviour** instead of relying on assumptions or mock testing\n- Setting up a technically functional **payment and funnel infrastructure**\n- Measuring interest before investing in **inventory, logistics, or scaling** efforts\n- Managing design, development, analytics, and marketing responsibilities as a **solo operator**\n\nThe project required balancing execution speed with sufficient realism to generate meaningful behavioural insights.",
    solution:
      "A **fully functional dropshipping storefront** was designed and developed as a controlled experimentation environment.",
    solutionSections: [
      {
        title: "Conversion-focused product experience",
        body: "The landing and product experience were structured around proven conversion principles:\n\n- Clear benefit-driven messaging **above the fold**\n- Strong visual hierarchy guiding users toward **primary actions**\n- Trust and reassurance patterns reducing perceived risk\n- Friction-reduction strategies in navigation and interaction flows\n- Demand validation via a **smoke-test funnel**",
      },
      {
        title: "Demand validation via smoke test",
        body: "Instead of immediately enabling purchases, a structured smoke-test mechanism was implemented to quantify real buying intent.\n\nUsers clicking the primary purchase CTA were redirected to a researched **out-of-stock restock page** designed to encourage high-intent visitors to leave their email for priority access.\n\nThis approach enabled measurement of:\n\n- CTA interaction behaviour\n- Funnel progression and drop-off points\n- Strength of demand signals",
      },
      {
        title: "Behavioural analytics and internal tooling",
        body: "User activity across pages and CTAs was tracked using **Umami** to monitor engagement patterns and validate assumptions.\n\nAdditionally, a simple internal admin interface was created to review captured waitlist emails and restock-page visits, providing a lightweight operational dashboard for early validation tracking.",
      },
      {
        title: "End-to-end e-commerce experimentation",
        body: "To simulate a realistic product launch scenario, the project also included:\n\n- Trend-based product research informed by personal product experience\n- Payment infrastructure configuration using **Stripe**\n- Store development supported by **AI-assisted coding workflows**\n- Creation of social media accounts and initial promotional content\n- Iterative refinement of messaging, layout, and interaction cues\n\nThis enabled exploration of both design execution and product decision-making under real market conditions.",
      },
    ],
    solutionAsideImage: "/images/theraneck-gallery/card-image.png",
    impact:
      "While not positioned as a fully scaled commercial launch, the project generated meaningful applied learning outcomes:\n\n- Developed practical understanding of dropshipping setup and operational workflows\n- Gained experience implementing **behavioural analytics** and interpreting funnel signals\n- Strengthened intuition for **conversion psychology** and intent measurement\n- Validated interest using observable user actions rather than hypothetical feedback\n- Built confidence in independently initiating, shipping, and evaluating product experiments\n\nOverall, the project accelerated the transition from conceptual UX thinking toward **market-oriented product experimentation** and growth awareness.",
    tools: [
      "Figma",
      "UX Audits",
      "Analytics Review",
      "Prototyping",
      "Umami",
      "AI-assisted Development (Cursor / CodeX / ChatGPT)",
      "Stripe",
    ],
    image: "/images/theraneck-gallery/theraneck%20thumbnail-updated.jpg",
    gallery: [
      {
        type: "image",
        src: "/images/theraneck-gallery/gallery-hero.png",
        alt: "TheraNeck storefront hero section",
        title: "Storefront Hero",
      },
    ],
  },
  "moes-tuinen": {
    title: "MOES Tuinen",
    subtitle: "Brand Awareness, Pop-up Activation & Social Media Strategy",
    year: "2025",
    client: "MOES Tuinen",
    clientLogo: "/images/moestuinenlogo.jpg",
    clientLogoDark: "/images/moestuinenlogo-darkmode.png",
    clientWebsite: "https://moes-tuinen.nl/",
    role: "Design-Based Researcher & Communication Designer",
    primaryActionLabel: "View Project's Report",
    primaryActionHref: "/images/moes-tuinen-report.pdf",
    primaryActionDownload: true,
    demoVideoSrc: "/images/moes-tuinen gallery/MOESTuinen-recap-video.mp4",
    demoVideoPoster: "/images/moes-tuinen gallery/MOESTuinen-recap-video-poster.jpg",
    demoVideoLabel: "Watch Demo Video",
    description: "A Design-Based Research graduation project for MOES Tuinen focused on improving brand visibility, user engagement, and community outreach in Amstelveen. The final concept combined a physical brand activation at Pure Markt with a bilingual social media strategy and ready-to-use communication assets.",
    challenge: "As MOES Tuinen expanded, **brand awareness** stayed low among **expats and internationals**. Communication on-site was also too informal, making the customer journey less clear. The key priority became a more visible and **accessible brand presence** in Amstelveen.",
    solution: "I developed a **high-impact, low-barrier activation**: a branded pop-up stand, bilingual flyers, and cherry tomato grow-kit giveaways. This was supported by a focused **social media strategy** with an introduction video and a “Meet the Gardener” mini-series to improve reach and engagement.",
    impact: "The intervention strengthened MOES Tuinen's local visibility and digital presence, especially among internationals and younger audiences. The Pure Markt activation also revealed strong volunteer ambassador potential, with members actively engaging the public. Most importantly, MOES received a replicable outreach toolkit (pop-up format, design materials, and content templates) that can be reused for future campaigns and partnerships.",
    tools: ["Design-Based Research", "Survey & Interviews", "Figma", "Canva", "Meta Business Suite"],
    image: "/images/project-moes-tuinen.jpg",
    gallery: [
      {
        type: "video",
        src: "/images/moes-tuinen gallery/Introduction Video.mp4",
        alt: "Introduction video",
        title: "Introduction Video",
        poster: "/images/moes-tuinen gallery/MOESTuinen-Intro-Video-poster.jpg"
      },
      {
        type: "video",
        src: "/images/moes-tuinen gallery/Pop Up Stand Design.mp4",
        alt: "Pop-up stand design video",
        title: "Pop-up Stand Design Video",
        poster: "/images/moes-tuinen gallery/Pop Up Stand Design-poster.jpg"
      },
      {
        type: "video",
        src: "/images/moes-tuinen gallery/🌱 Meet Cansu.mp4",
        alt: "Meet Cansu video",
        title: "Meet Cansu",
        poster: "/images/moes-tuinen gallery/🌱 Meet Cansu-poster.jpg"
      },
      {
        type: "video",
        src: "/images/moes-tuinen gallery/🌿 Meet Jasper.mp4",
        alt: "Meet Jasper video",
        title: "Meet Jasper",
        poster: "/images/moes-tuinen gallery/🌿 Meet Jasper-poster.jpg"
      },
      {
        type: "video",
        src: "/images/moes-tuinen gallery/🌿 Meet Margret.mp4",
        alt: "Meet Margret video",
        title: "Meet Margret",
        poster: "/images/moes-tuinen gallery/🌿 Meet Margret-poster.jpg"
      },
      {
        type: "video",
        src: "/images/moes-tuinen gallery/🌿 Meet Sascha.mp4",
        alt: "Meet Sascha video",
        title: "Meet Sascha",
        poster: "/images/moes-tuinen gallery/🌿 Meet Sascha-poster.jpg"
      },
      {
        type: "image",
        src: "/images/moes-tuinen gallery/Grow Kit Giveaway.jpg",
        alt: "Grow kit giveaway visual",
        title: "Grow Kit Giveaway"
      },
      {
        type: "image",
        src: "/images/moes-tuinen gallery/Grow Kit Giveaway Prodcution.jpg",
        alt: "Grow kit giveaway production",
        title: "Grow Kit Giveaway Production"
      },
      {
        type: "image",
        src: "/images/moes-tuinen gallery/Grow Kit Contents - MOES Tuinen.jpg",
        alt: "Grow kit contents visual",
        title: "Grow Kit Contents"
      },
      {
        type: "image",
        src: "/images/moes-tuinen gallery/Pop Up Stand Design.png",
        alt: "Pop-up stand design visual",
        title: "Pop-up Stand Design"
      },
      {
        type: "image",
        src: "/images/moes-tuinen gallery/MOES Tuinen Poster.png",
        alt: "Poster design",
        title: "Poster Design"
      },
      {
        type: "document",
        src: "/images/moes-tuinen gallery/Deliverables,  Project Timeline & Budget.pdf",
        alt: "Deliverables timeline and budget document",
        title: "Deliverables, Project Timeline & Budget"
      }
    ]
  },
  "amstelhof-connect": {
    title: "Amstelhof Connect",
    subtitle: "Staff Operations, Personalization & Internal Communication App Concept",
    year: "2025",
    client: "Amstelhof Sport & Health Club",
    clientLogo: "/images/amstelhof-connect gallery/amstelhof-logo light mode.png",
    clientLogoDark: "/images/amstelhof-connect gallery/amstelhof-logo dark mode.png",
    clientWebsite: "https://www.amstelhof.com/",
    role: "UX/UI Designer, Researcher & Concept Strategist",
    primaryActionLabel: "View Figma Prototype",
    primaryActionHref: "https://www.figma.com/proto/wVKWBrwyRTkEJ3cJ9fuw2s/Amstelhof-Staff-App?scaling=contain",
    demoVideoLabel: "View Project's Report",
    demoVideoSrc: "/images/amstelhof-connect gallery/(Report) 16-12-24 - 628674 Omar Abdulghani -  689779 Niklas forget - UoS2 - Marketing of Value Creation_compressed.pdf",
    deviceMockup: {
      type: "ipad",
      orientation: "landscape",
      mode: "static",
      showArrows: true,
      images: [
        "/images/amstelhof-connect gallery/Amstelhof Connect images/1.png",
        "/images/amstelhof-connect gallery/Amstelhof Connect images/2.png",
        "/images/amstelhof-connect gallery/Amstelhof Connect images/3.png",
        "/images/amstelhof-connect gallery/Amstelhof Connect images/4.png",
        "/images/amstelhof-connect gallery/Amstelhof Connect images/5.png",
        "/images/amstelhof-connect gallery/Amstelhof Connect images/6.png"
      ],
    },
    description: "Amstelhof Connect is a staff-first app concept for Amstelhof Sport & Health Club, developed to centralize communication, task coordination, and member follow-up. This project was created in collaboration with my classmate Niklas Forget: I led the app concept and prototype design, while we worked together on research and early-stage ideation. The outcome combines strategic marketing goals with iterative UX development to improve internal workflows and support more personalized member experiences.",
    challenge: "Amstelhof staff worked across **fragmented tools** for communication, scheduling, and feedback, which created **operational inefficiencies** and reduced team coordination. At the same time, staff found it difficult to scale **personalized member engagement** because member insights and follow-up actions were scattered.",
    solution: "Using an **iterative, user-centered process** (interviews, survey, focus group, and usability tests), we designed a modular prototype with four core layers: an **Email Center with AI support**, a **Happiness Index & Feedback Feed**, a **Member Interaction & Follow-Up Center**, and a **Staff Center** for tasks, scheduling, messaging, and role-based permissions.",
    impact: "The concept showed strong validation from research and testing: around **500 survey responses**, with **70%** indicating personalized interactions influence loyalty, **68%** saying recognition increases consistency, and **59%** showing interest in rewards-based engagement. The final prototype created a clear roadmap to streamline staff operations and strengthen member retention through proactive, data-informed communication.",
    tools: ["Figma", "Interviews", "Survey Analysis", "Focus Group", "Usability Testing"],
    image: "/images/project-amstelhof-connect.jpg",
    gallery: [
      {
        type: "image",
        src: "/images/amstelhof-connect gallery/Members Center.jpg",
        alt: "Amstelhof members center screen",
        title: "Members Center"
      },
      {
        type: "image",
        src: "/images/amstelhof-connect gallery/Main Dashboard.png",
        alt: "Amstelhof main dashboard screen",
        title: "Main Dashboard"
      },
      {
        type: "document",
        src: "/images/amstelhof-connect gallery/Amstelhof Connect End Presentation.pdf",
        alt: "Amstelhof Connect end presentation",
        title: "Amstelhof Connect End Presentation"
      }
    ]
  },
  "patronapp": {
    title: "PatronApp",
    subtitle: "Chosen App Concept for Patronaat's International Audience",
    year: "2024",
    client: "Patronaat",
    clientLogo: "/images/patronapp gallery/patronaat logo.png",
    clientLogoDark: "/images/patronapp gallery/patronaat logo.png",
    clientWebsite: "https://patronaat.nl/",
    role: "Concept Lead & UX/UI Designer (Adobe XD)",
    primaryActionLabel: "View Adobe XD Prototype",
    primaryActionHref: "https://xd.adobe.com/view/42819443-3895-426f-a706-cba6af4b7fd8-17d2/",
    demoVideoSrc: "/images/patronapp gallery/PatronApp Promo 2.mp4",
    deviceMockup: {
      type: "iphone",
      orientation: "portrait",
      mode: "interactive",
      iframeSrc: "https://xd.adobe.com/embed/439405d9-a8db-4f25-9593-524b00c3079e-16c7/",
      iframeTitle: "PatronApp Adobe XD prototype",
      showArrows: false,
      deferIframeUntilPlay: true,
      backClosesPrototype: true,
      allowFullscreen: false
    },
    description: "PatronApp was developed with my classmates in **ZOOTS** (Zuzanna, Omar, Oliwia, Tamara, and Susanna) for Patronaat in Haarlem. Across the three module phases - **Creation, Justification, and Production** - we proposed three concepts, and **PatronApp (my concept)** was selected by the client for further development. I led the app ideation and designed the interactive prototype in Adobe XD.",
    challenge: "Patronaat needed to improve **online communication and reach**, especially for **international visitors** who faced language and inclusion barriers. Existing communication felt too generic, while users asked for a more personal, interactive, and community-driven music venue experience.",
    solution: "I translated the concept into a fully interactive Adobe XD prototype focused on **usability, social connection, and immersion**. Core features included multilingual onboarding, agenda and ticket flow, Spotify/Apple Music-based recommendations, community matching and chat, in-venue games and rewards, and the **Patronaat+** membership layer with exclusive content and benefits.",
    impact: "PatronApp received strong feedback for its **colorful UI, clear navigation, and social features**, and was chosen by Patronaat as the concept to continue. The project delivered a practical roadmap that combined product design and marketing strategy, including launch planning, content direction, and phased implementation from demo toward full technical development.",
    tools: ["Adobe XD", "User Interviews", "Survey Research", "Ideation Methods", "Prototype Testing"],
    image: "/images/project-patronapp.jpg",
    gallery: [
      {
        type: "video",
        src: "/images/patronapp gallery/PatronApp Promo 1.mp4",
        alt: "PatronApp promo video 1",
        title: "PatronApp Promo 1"
      },
      {
        type: "video",
        src: "/images/patronapp gallery/PatronApp Promo 2.mp4",
        alt: "PatronApp promo video 2",
        title: "PatronApp Promo 2"
      },
      {
        type: "image",
        src: "/images/patronapp gallery/PatronApp.jpg",
        alt: "PatronApp concept visual",
        title: "PatronApp Visual"
      },
      {
        type: "document",
        src: "/images/patronapp gallery/End Report - PatronApp.pdf",
        alt: "End report document",
        title: "End Report - PatronApp"
      },
      {
        type: "document",
        src: "/images/patronapp gallery/Debriefing Report.pdf",
        alt: "Debriefing report document",
        title: "Debriefing Report"
      }
    ]
  },
  "hallencity": {
    title: "HallenCity+",
    subtitle: "Inclusive Cinema Experience App Concept",
    year: "2024",
    client: "De FilmHallen",
    clientLogo: "/images/hallencity gallery/logo-De-Filmhallen (light mode).png",
    clientLogoDark: "/images/hallencity gallery/logo-De-Filmhallen (dark mode).png",
    clientLogoClass: "h-24",
    clientWebsite: "https://filmhallen.nl/",
    role: "Research & Concept Lead (Internal/External Analysis, Ideation, Adobe XD UX/UI Design)",
    primaryActionLabel: "View Adobe XD Prototype",
    primaryActionHref: "https://xd.adobe.com/view/29c63204-8788-48d1-b055-25073fbd86ba-7c95/",
    description: "HallenCity+ was developed in a team project for De FilmHallen as an all-in-one cinema app concept designed to be inclusive for everyone. I was responsible for the internal and external research, ideation process, and the app concept design in Adobe XD.",
    challenge: "The cinema journey was fragmented across ticketing, snacks, venue information, and engagement touchpoints. Research showed users wanted a smoother end-to-end experience with better convenience, comfort, and accessible interactions while keeping the cinema experience welcoming for all visitors.",
    solution: "We combined desk and field research methods, including stakeholder analysis, interviews, empathy mapping, persona and journey mapping, and concept testing. Based on these insights, I created HallenCity+: an app concept that unifies ticket booking, snack pre-order and pickup, activity discovery, venue navigation, and in-app incident reporting.",
    impact: "User testing validated the concept's clear layout and ease of use, while feedback helped refine features such as map coverage and point-system clarity. The project delivered a practical concept roadmap that can reduce friction, improve customer experience, and strengthen engagement before, during, and after cinema visits.",
    tools: ["Adobe XD", "Interview Research", "Empathy Mapping", "Journey Mapping", "Stakeholder Analysis"],
    image: "/images/hallen-city-app.png",
    deviceMockup: {
      type: "iphone",
      mode: "interactive",
      orientation: "portrait",
      iframeSrc: "https://xd.adobe.com/embed/29c63204-8788-48d1-b055-25073fbd86ba-7c95/",
      iframeTitle: "HallenCity+ prototype",
      showArrows: false,
      deferIframeUntilPlay: true,
      backClosesPrototype: true,
      allowFullscreen: false
    },
    gallery: [
      {
        type: "image",
        src: "/images/hallen-city-app.png",
        alt: "HallenCity+ app concept visual",
        title: "HallenCity+ App Visual"
      }
    ]
  },
  "pro-detailing": {
    title: "Pro Detailing",
    subtitle: "Digital Marketing Plan, UX/UI Optimization & Conversion Strategy",
    year: "2024",
    client: "Pro Detailing",
    clientLogo: "/images/pro-detailing gallery/pro-detailing-logo (light mode).png",
    clientLogoDark: "/images/pro-detailing gallery/pro-detailing-logo (dark mode).png",
    clientWebsite: "https://www.pro-detailing.de/",
    role: "UI/UX & Conversion Lead, Internal/External Analysis, KPI & SMART Goal Planning",
    description: "Developed in a team for my Digital Marketing minor at Rotterdam Business School, this project delivered a full Digital Marketing Plan for Pro Detailing. I focused on **UI/UX improvements and conversion optimization**, while also contributing to the **internal/external analysis** and defining **SMART goals with KPIs** to guide execution.",
    challenge: "Pro Detailing had **low social engagement**, weak conversion from social channels, and a website experience that needed clearer navigation, stronger product information, and more persuasive conversion paths.",
    solution: "We built a complete strategy across the funnel: digital health check, personas, customer journey and content mapping, competitor and partner analysis, SWOT/TOWS, and channel plans. My core contribution was the **website UX/UI redesign and conversion-focused prototype work** (Adobe XD), including clearer page structure, improved product communication, and stronger CTA flow.",
    impact: "The project provided Pro Detailing with a practical roadmap covering **SEO, social media, email marketing, and web optimization**, supported by measurable targets such as growth in engagement, traffic, CTR, and repeat purchase behavior. The redesign direction created a stronger foundation for turning visits and social traffic into qualified conversions.",
    tools: ["Adobe XD", "Customer Journey Mapping", "SWOT/TOWS", "SMART KPI Framework", "Google Analytics"],
    image: "/images/pro-detaling-project.jpg",
    deviceMockup: {
      type: "desktop",
      mode: "interactive",
      orientation: "landscape",
      iframeSrc: "https://xd.adobe.com/embed/c1387df0-0e9c-4b18-8b55-0f7e6aea7d3f-946b/",
      iframeTitle: "Pro Detailing prototype",
      showArrows: false,
      allowFullscreen: true
    },
    gallery: [
      {
        type: "image",
        src: "/images/pro-detaling-project.jpg",
        alt: "Imrpoved UI/UX visual",
        title: "Imrpoved UI/UX visual"
      }
    ]
  },
  "pphe-hotel": {
    title: "PPHE Hotel Group",
    subtitle: "UX/UI, SEO & Conversion Optimization Across Hotel Websites",
    year: "2024",
    client: "PPHE Hotel Group",
    clientLogos: [
      {
        src: "/images/pphe-hotel-group gallery/pphe-hotel-group-logo.png",
        href: "https://www.pphe.com/",
        alt: "PPHE Hotel Group logo",
        // White-only logo: shown black on the light theme.
        lightModeClass: "brightness-0 dark:brightness-100"
      },
      {
        src: "/images/pphe-hotel-group gallery/artotel-logo-png_seeklogo-342919.png",
        href: "https://artotel.com",
        alt: "art'otel logo",
        logoClass: "h-14 scale-110 ms-2",
        lightModeClass: "brightness-0 dark:brightness-100"
      }
    ],
    role: "Digital Marketing and Web Development Coordinator Intern",
    description: "During my internship at PPHE Hotel Group, I worked on UX/UI and web optimization initiatives across multiple hotel and venue websites. My scope combined hands-on interface improvements with technical performance analysis, supporting both user experience quality and business conversion goals.",
    challenge: "PPHE websites faced recurring **UX friction**, including booking-flow usability issues, missing or inconsistent multilingual content, and technical performance bottlenecks. The challenge was to improve **usability, speed, and conversion potential** while maintaining brand consistency across different teams and properties.",
    solution: "I contributed through a structured optimization workflow: WordPress UX issue resolution, A/B testing hypotheses and prototypes for booking interfaces, GTmetrix-led technical SEO audits, and data analysis using Google Analytics, Google Search Console, and Google Tag Manager. I also created Figma prototypes for page improvements (including Park Plaza Moments and Tozi Events) and coordinated implementation with internal stakeholders and external development partners.",
    impact: "The work created a clearer and more scalable optimization foundation for PPHE's web ecosystem. A/B testing validated high-impact UX changes (including a fixed booking panel approach), while technical audit actions improved page performance priorities and handoff clarity. Overall, the project strengthened decision-making with data-driven insights and improved alignment between UX design, marketing, and development teams.",
    tools: ["Figma", "WordPress", "Google Analytics", "Google Search Console", "GTmetrix", "Asana"],
    image: "/images/pphe-project.jpg",
    gallery: [
      {
        type: "image",
        src: "/images/pphe-hotel-group gallery/project images/Booking Panel Improvement.png",
        alt: "Booking panel improvement",
        title: "Booking Panel Improvement"
      },
      {
        type: "image",
        src: "/images/pphe-hotel-group gallery/project images/Park Plaza M&E Panel Improvement.png",
        alt: "Park Plaza M&E panel improvement",
        title: "Park Plaza M&E Panel Improvement"
      },
      {
        type: "image",
        src: "/images/pphe-hotel-group gallery/project images/artotel Booking Panel Mobile Improvement.png",
        alt: "art'otel booking panel mobile improvement",
        title: "art'otel Booking Panel Mobile Improvement"
      },
      {
        type: "image",
        src: "/images/pphe-hotel-group gallery/project images/artotel Destinations Desktop Improvement.png",
        alt: "art'otel destinations desktop improvement",
        title: "art'otel Destinations Desktop Improvement"
      },
      {
        type: "image",
        src: "/images/pphe-hotel-group gallery/project images/artotel Destinations Mobile Improvement.png",
        alt: "art'otel destinations mobile improvement",
        title: "art'otel Destinations Mobile Improvement"
      },
      {
        type: "document",
        src: "/images/pphe-hotel-group gallery/Personal Development Report 1.pdf",
        alt: "Personal Development Report 1",
        title: "Personal Development Report 1"
      },
      {
        type: "document",
        src: "/images/pphe-hotel-group gallery/Personal Development Report 2.pdf",
        alt: "Personal Development Report 2",
        title: "Personal Development Report 2"
      }
    ]
  },
  "burning-man-campaign": {
    title: "Burning Man Brand Positioning & Event Promotion",
    subtitle: "Audience Research, Event Promotion Strategy & Poster Design",
    year: "2021-2022",
    client: "Burning Man (Academic Client Case)",
    clientLogo: "/images/burningman gallery/Burning_Man_Project_Logo (light mode).png",
    clientLogoDark: "/images/burningman gallery/Burning_Man_Project_Logo (dark mode).png",
    clientLogoClass: "h-14",
    clientWebsite: "https://burningman.org/",
    role: "Researcher & Poster Designer",
    description: "This project combined **brand positioning research**, **event promotion strategy**, and **poster design** for Burning Man. Working in a team, I translated research insights into a clearer communication direction and designed visual outputs to support audience engagement.",
    challenge: "Burning Man needed sharper communication around **inclusivity, media exposure, and safety**, while still preserving its unique identity. The key challenge was turning broad brand values into **practical, audience-facing promotion assets**.",
    solution: "We conducted internal and external analysis, competitor comparison, and survey-based insight gathering. From this, we built a focused event-promotion concept and I developed the final poster direction to reflect **brand values, audience fit, and campaign clarity**.",
    impact: "The project delivered a reusable strategy-to-design workflow: from research question setup and survey analysis to creative execution. It produced concrete materials that strengthened how the event could communicate positioning and improve **awareness, consistency, and engagement**.",
    tools: ["Survey Research", "SWOT/PESTLE Analysis", "Competitor Analysis", "Creative Briefing", "Poster Design", "Adobe Photoshop"],
    image: "/images/burningman.jpg",
    gallery: [
      {
        type: "image",
        src: "/images/burningman gallery/Burning Man's Designed Poster.jpg",
        alt: "Burning Man designed poster",
        title: "Burning Man's Designed Poster"
      },
      {
        type: "document",
        src: "/images/burningman gallery/Brand Positioning Report.pdf",
        alt: "Brand Positioning Report",
        title: "Brand Positioning Report"
      },
      {
        type: "document",
        src: "/images/burningman gallery/Event Promotion Research.pdf",
        alt: "Event Promotion Research",
        title: "Event Promotion Research"
      },
      {
        type: "document",
        src: "/images/burningman gallery/Socially Engaged Event Research.pdf",
        alt: "Socially Engaged Event Research",
        title: "Socially Engaged Event Research"
      }
    ]
  },
  "streaming-emotions-value-plan": {
    title: "Jacob Drescher Value Creation Strategy",
    subtitle: "Music Data Analysis, Audience Insights & Growth Plan",
    year: "2022",
    client: "Jacob Drescher (.WAV Media Project)",
    clientLogo: "/images/jacobdrescher gallery/jacobdrescher logo (light mode).png",
    clientLogoDark: "/images/jacobdrescher gallery/jacobdrescher logo (dark mode).png",
    clientWebsite: "https://www.instagram.com/jacob.drescher/",
    role: "Researcher (.WAV Media)",
    description: "Developed in a team project for artist Jacob Drescher, this case focused on building a **value creation strategy** grounded in market and audience data. My contribution centered on research synthesis to shape practical growth recommendations.",
    challenge: "The artist needed a clearer path to grow visibility and engagement in a crowded music market. The challenge was turning fragmented qualitative and quantitative inputs into a **focused, actionable artist growth plan**.",
    solution: "We combined interview transcription analysis, genre and market research, audience segmentation, and value-creation planning. The final output aligned content direction, audience touchpoints, and brand communication into one coherent strategy framework.",
    impact: "The project delivered a structured roadmap for audience development and stronger artist positioning, including practical recommendations for content and engagement channels. It created a research-backed foundation for **sustainable audience growth** and more consistent brand communication.",
    tools: ["Interview Analysis", "Market Research", "Audience Segmentation", "Value Proposition Design", "Strategic Planning"],
    image: "/images/jacobdrescher.jpg",
    gallery: [
      {
        type: "document",
        src: "/images/jacobdrescher gallery/Data Analysis Report (Arcando).pdf",
        alt: "Data Analysis Report (Arcando)",
        title: "Data Analysis Report (Arcando)"
      },
      {
        type: "document",
        src: "/images/jacobdrescher gallery/Value Creation Report 1.pdf",
        alt: "Value Creation Report 1",
        title: "Value Creation Report 1"
      },
      {
        type: "document",
        src: "/images/jacobdrescher gallery/Value Creation Report 2.pdf",
        alt: "Value Creation Report 2",
        title: "Value Creation Report 2"
      }
    ]
  },
  "beex-export-strategy": {
    title: "BEEX Belgium Export Strategy",
    subtitle: "Export Research, Financial Planning & Market Entry Roadmap",
    year: "2022-2023",
    client: "BEEX Branding",
    clientLogo: "/images/beex gallery/beexlogo (light mode).png",
    clientLogoDark: "/images/beex gallery/beexlogo dark mode).png",
    clientWebsite: "https://beexbranding.com/",
    role: "Financial Manager & Research Lead",
    description: "This project developed a full **export strategy** for BEEX Branding's expansion into Belgium. I led financial planning and contributed to market and organizational research to align strategic direction with operational feasibility.",
    challenge: "BEEX needed a realistic market-entry plan balancing **commercial opportunity, operational setup, and financial viability**. The team had to translate research into decisions on market approach, risk handling, and measurable objectives.",
    solution: "We produced an integrated package: export plan, export research, organizational analysis, and financial planning. My focus was building the financial foundation and supporting strategic analysis so recommendations remained data-backed and executable.",
    impact: "The outcome provided BEEX with a practical roadmap for Belgium expansion, including strategic priorities, operational considerations, and financial scenarios. It improved decision confidence by connecting **market insights, risk awareness, and budget logic** in one coherent plan.",
    tools: ["Financial Modeling", "Export Research", "SWOT/PESTLE Analysis", "Operational Planning", "SMART KPI Framing"],
    image: "/images/beex.jpg",
    gallery: [
      {
        type: "document",
        src: "/images/beex gallery/Export Research.pdf",
        alt: "Export Research",
        title: "Export Research"
      },
      {
        type: "document",
        src: "/images/beex gallery/Export Plan.pdf",
        alt: "Export Plan",
        title: "Export Plan"
      },
      {
        type: "document",
        src: "/images/beex gallery/Financial Export Plan (Excel File).xlsx",
        alt: "Financial Export Plan (Excel File)",
        title: "Financial Export Plan (Excel File)"
      }
    ]
  },
  "lindehof-ai-assistant": {
    title: "Lindehof AI Assistant",
    subtitle: "A Multilingual AI Assistant for a Small Business Website (Live Demo)",
    year: "2026",
    client: "Self-Initiated · Demo for a Fictional Club",
    overviewLinkHref: "https://lindehof-ai-faq-demo.vercel.app",
    overviewLinkLabel: "lindehof-ai-faq-demo.vercel.app",
    primaryActionLabel: "Try the Live Demo",
    primaryActionHref: "https://lindehof-ai-faq-demo.vercel.app",
    role: "Concept, UX & Conversation Design, AI Setup",
    description:
      "Lindehof Family Sports is a **fictional** family sports club in Amstelveen, and its website is a **live demo** of a service I offer: small AI setups for small businesses. Visitors can ask the club's assistant about opening hours, prices, classes or the free trial in **English, Dutch or Arabic**, and get a short answer in their own language.\n\nAmstelveen is home to many international families, and small businesses rarely have staff who can answer in every language. I designed the site and the chat experience, set up the club's FAQ and the assistant's rules, and built it with Claude Code and Google's Antigravity for coding-related tasks, with Google's **Gemini** as the AI model.",
    challenge:
      "An AI assistant on a business website is only useful if people can **trust what it says**. A wrong price, an invented policy or medical advice from a sports club would do more harm than having no assistant at all.\n\nIt also had to feel natural in three languages, including Arabic written **right to left**, keep the API key and costs safe on a free tier, and work well on a phone.",
    solution:
      "- **Answers only from the club's own information:** the assistant gets the club's FAQ as its only source, so it answers about hours, prices and classes, and says so when something isn't covered instead of guessing\n- **Clear rules (guardrails):** no invented prices or policies, no medical advice, no personal data, and it refuses attempts to change its role; answers stay short and plain\n- **Three languages, one experience:** a language switch for English, Dutch and Arabic with a full right-to-left layout for Arabic, the visitor's choice remembered, and suggested questions in each language\n- **Safe by design:** the API key stays on the server, message length and history are capped, there is a simple rate limit per visitor, and a friendly \"busy, try again\" message appears in the visitor's language when the free quota runs out\n- **Fast answers:** I compared Gemini models and chose Flash-Lite, which answers in about a second; the larger model was too slow and often overloaded on the free tier\n- **Tested like a client project:** price questions, a sauna the club doesn't have (correctly \"no\"), a prompt-injection attempt (refused) and a medical question (no advice, refers to a doctor), across all three languages",
    impact:
      "The assistant is **live**, and anyone can try it. It turns a service idea into something a small business owner can click and test in seconds, which says more than a pitch.\n\nIt taught me that the real work in an AI product is not the model but the **rules around it**: what it may answer, what it must refuse, how it fails politely, and how it keeps costs and data safe. For a real business I would swap in their own checked FAQ, add a privacy note and use a paid key with a spending limit.",
    tools: ["Google Gemini (Flash-Lite)", "JavaScript", "HTML & CSS", "Vercel Serverless Functions", "Claude Code", "Google Antigravity"],
    image: "/images/lindehof-gallery/hero.jpg",
    gallery: [
      { src: "/images/lindehof-gallery/chat-en.jpg", title: "Answering a Price Question" },
      { src: "/images/lindehof-gallery/chat-nl.jpg", title: "Answering in Dutch" },
      { src: "/images/lindehof-gallery/chat-ar.jpg", title: "Arabic, Right to Left" },
      { src: "/images/lindehof-gallery/guardrail-en.jpg", title: "Refusing a Role Change" },
      { src: "/images/lindehof-gallery/mobile-en.jpg", title: "On a Phone" },
      { src: "/images/lindehof-gallery/home-en.jpg", title: "The Club Website" }
    ]
  },
  "damascene-house": {
    title: "Damascus",
    subtitle: "A Social VR Tribute to a Damascene House and the Old City Around It",
    year: "2026",
    client: "Self-Initiated · Altspace",
    overviewLinkHref: "https://altvr.app/worlds/@damascene",
    overviewLinkLabel: "altvr.app/worlds/@damascene",
    primaryActionLabel: "Visit the World on Altspace",
    primaryActionHref: "https://altvr.app/worlds/@damascene",
    demoVideoSrc: "/images/damascene-gallery/damascus-film.mp4",
    demoVideoPoster: "/images/damascene-gallery/damascus-film-poster.jpg",
    demoVideoLabel: "Watch the Film",
    role: "Concept, Research, World & Interaction Design",
    description:
      "Damascus is a **live social VR world** on Altspace. Friends visit a traditional courtyard house together, then open its street door and walk out into the old city.\n\n**The house** looks inward, as Damascene houses do: plain walls to the street, and all its beauty facing an open courtyard with a fountain, plants and striped ablaq stone. Visitors sit in the shaded **liwan**, climb the stairs to the upper galleries and share Arabic coffee.\n\n**Outside,** winding lanes lead to a square with a creaking water wheel, a covered souq, a khan with striped stone domes, the wall of the Umayyad Mosque and the Nawfara Café.\n\n**This is a tribute to Damascus, not a replica.** I did not try to copy the city street by street. I chose places, crafts and small habits that Damascus is loved for, and brought them together in one walk. The real city is far richer.\n\nDamascus is part of my heritage, and I wanted to welcome visitors the way a Damascene family welcomes its guests. I did the research and the concept, designed every space and interaction, and built it in **Unity**, where I used Claude Code and Google's Antigravity for coding-related tasks.",
    challenge:
      "For the past 15 years, Syria has mostly been in the news because of war. Many people know little about it beyond the conflict, and many have been put off visiting. I wanted to show a different side: the calm, the hospitality and the beauty of a Damascene home, and the life in the streets around it.\n\nSo I built this world on Altspace, a social VR platform where people meet online and share experiences together. Visitors can get a taste of Damascus from home, learn about the house and the city, and perhaps feel like visiting the real Damascus one day. The challenge was to make it feel **calm, warm and lived-in** rather than like a museum, tell its story without walls of text, and keep it running smoothly on a **standalone Quest 3** headset, even with a whole neighbourhood outside the door. That meant low-poly models instead of high-end graphics: I used Meshy to generate props based on traditional Damascene furniture and objects, and kept every asset light enough for Altspace to run.",
    solution:
      "- **From one house to a walk through the old city:** the first version was only the courtyard house. Then I opened the street door and added the lanes, the souq, the khan and the mosque square\n- **Inspired by real places, not copied from them:** the water wheel is borrowed from the city of Hama, the covered souq is a small tribute to Souq al-Hamidiyeh, and the domed hall is inspired by Khan As'ad Pasha, built around 1752\n- **Things to do together:** pour and share **Arabic coffee**, pound ice cream the way the Bakdash shop does, blow a glass vase, lay a mosaic and play with shadow puppets\n- **45 short stories instead of walls of text:** blue \"i\" buttons beside the shops and sights each open one short, researched story about Damascus and Syria. A guide book introduces the house, and a small compass on your wrist opens a map of the lanes\n- **Neighbours in their own words:** an old television plays a 1991 interview in which Jewish, Christian and Muslim neighbours talk about sharing one Damascus house\n- **Shared mood controls:** one Day/Night button and one Music button (the oud song Ya Mal El Sham, performed by Kutaibeh Ismail) that change the world for everyone in the room\n- **Built for the headset:** I measured frame times on the Quest 3 and optimised step by step: baked night lamps, one realtime sun or moon, lighter props, and simpler copies of the heaviest objects when they are far away",
    impact:
      "Damascus is **published and live**. It is my second complete VR world, and more personal than the first. It started as one quiet house and grew into a walk through an old city. It taught me to design from research and reference images, to **capture the feeling of a place** instead of copying it, and to trade detail for comfort when a headset sets the limits.\n\nMost of all, it does what I like doing most: turning an idea into a place people enjoy, built to feel welcoming to people from other cultures.",
    tools: ["Unity", "Altspace Creator SDK", "Claude Code", "Google Antigravity", "Meshy", "Baked Lighting"],
    image: "/images/damascene-gallery/hero.jpg",
    gallery: [
      {
        type: "video",
        src: "/images/damascene-gallery/damascus-film.mp4",
        poster: "/images/damascene-gallery/damascus-film-poster.jpg",
        alt: "Damascus: a film of the world",
        title: "Damascus: The Film"
      },
      { src: "/images/damascene-gallery/courtyard-day.jpg", title: "Courtyard by Day" },
      { src: "/images/damascene-gallery/courtyard-night.jpg", title: "Courtyard at Night" },
      { src: "/images/damascene-gallery/lane.jpg", title: "The Lane Outside the House" },
      { src: "/images/damascene-gallery/liwan-evening.jpg", title: "The Liwan in the Evening" },
      { src: "/images/damascene-gallery/coffee-pour.jpg", title: "Pouring Arabic Coffee" },
      { src: "/images/damascene-gallery/water-wheel.jpg", title: "The Water Wheel Square" },
      { src: "/images/damascene-gallery/souq.jpg", title: "The Covered Souq" },
      { src: "/images/damascene-gallery/khan.jpg", title: "The Khan, Inspired by Khan As'ad Pasha" },
      { src: "/images/damascene-gallery/souq-street-night.jpg", title: "The Souq Street at Night" },
      { src: "/images/damascene-gallery/mosque-square.jpg", title: "The Mosque Square" },
      { src: "/images/damascene-gallery/low-poly.jpg", title: "The Same Square in Low-Poly Triangles" },
      { src: "/images/damascene-gallery/nawfara-cafe.jpg", title: "Nawfara Café" },
      { src: "/images/damascene-gallery/shadow-theatre.jpg", title: "Shadow Theatre" },
      { src: "/images/damascene-gallery/storyteller.jpg", title: "The Storyteller's Corner" },
      { src: "/images/damascene-gallery/info-card.jpg", title: "One of the 45 Stories" }
    ]
  },
  "balcony-x": {
    title: "Balcony X 2.0",
    subtitle: "A Social VR World for Watching, Playing and Hanging Out Together",
    year: "2026",
    client: "Self-Initiated · Altspace",
    overviewLinkHref: "https://altvr.app/worlds/@balcony",
    overviewLinkLabel: "altvr.app/worlds/@balcony",
    primaryActionLabel: "Visit the World on Altspace",
    primaryActionHref: "https://altvr.app/worlds/@balcony",
    demoVideoSrc: "/images/balcony-x-gallery/balcony-x-reel.mp4",
    demoVideoPoster: "/images/balcony-x-gallery/balcony-x-reel-poster.jpg",
    demoVideoLabel: "Watch Demo Video",
    role: "Concept, World Design & AI-Directed Build",
    description:
      "Balcony X 2.0 is a **live social VR world** on Altspace: a rooftop and balcony above a night-time city where friends meet to watch videos together, play, and simply hang out.\n\nIt reimagines the original Balcony X from the first AltspaceVR with a fresh look and new features. I defined the concept, the mood and every interaction, then built it in **Unity** with the Altspace Creator SDK, where I used Claude Code and Google's Antigravity for coding-related tasks.",
    challenge:
      "Social VR spaces often feel empty or confusing: people arrive, don't know what to do, and leave. The challenge was to design a place that feels **cozy and alive the moment you arrive**, gives groups of friends **easy shared activities**, and still runs smoothly on standalone VR headsets with strict performance limits.",
    solution:
      "- **Shared watching:** video projectors on the balcony and the rooftop, plus a lounge TV and an elevator display, so a group can watch together\n- **One control center:** a Balcony World Kiosk where visitors control the projectors, drone shows, games and the weather, so nobody needs instructions\n- **Mood and atmosphere:** weather changes (clear, fog, rain, snow), string lights, a rooftop fireplace and a city skyline\n- **Things to discover:** a playable piano, an elevator and small details that reward exploring\n- **Performance:** baked lighting and optimized assets to keep the world smooth in VR",
    impact:
      "Balcony X 2.0 is **published and live**. It is my first complete VR world and taught me how to direct a large, multi-system creative build from idea to release: designing for groups instead of single users, balancing atmosphere with headset performance, and making features discoverable without a manual.\n\nMy second world, **Damascus**, is now live too: a calm VR visit to a traditional courtyard house and the old city lanes around it.",
    tools: ["Unity", "Altspace Creator SDK", "Claude Code", "Unity MCP", "Gemini", "Baked Lighting"],
    image: "/images/balcony-x-gallery/hero.jpg",
    gallery: [
      {
        type: "video",
        src: "/images/balcony-x-gallery/balcony-x-reel.mp4",
        poster: "/images/balcony-x-gallery/balcony-x-reel-poster.jpg",
        alt: "Balcony X 2.0 walkthrough video",
        title: "World Walkthrough Reel"
      },
      { src: "/images/balcony-x-gallery/01-balcony-lounge.jpg", title: "Balcony Lounge" },
      { src: "/images/balcony-x-gallery/02-table-for-two.jpg", title: "Table for Two" },
      { src: "/images/balcony-x-gallery/03-playable-piano.jpg", title: "Playable Piano" },
      { src: "/images/balcony-x-gallery/04-world-kiosk.jpg", title: "Balcony World Kiosk" },
      { src: "/images/balcony-x-gallery/05-drone-show.jpg", title: "Drone Show" },
      { src: "/images/balcony-x-gallery/06-rooftop-cinema.jpg", title: "Rooftop Cinema" },
      { src: "/images/balcony-x-gallery/07-rooftop-fireplace.jpg", title: "Rooftop Fireplace" },
      { src: "/images/balcony-x-gallery/08-weather-snow.jpg", title: "Weather: Snow" },
      { src: "/images/balcony-x-gallery/09-fireplace-in-snow.jpg", title: "Fireplace in the Snow" },
      { src: "/images/balcony-x-gallery/10-weather-fog.jpg", title: "Weather: Fog" },
      { src: "/images/balcony-x-gallery/11-glass-elevator.jpg", title: "Glass Elevator" },
      { src: "/images/balcony-x-gallery/12-celebrations.jpg", title: "Celebrations (Birthday Mode)" },
      { src: "/images/balcony-x-gallery/13-welcome-guide.jpg", title: "Arrival & Welcome Guide" },
      { src: "/images/balcony-x-gallery/14-balcony-projector.jpg", title: "Balcony Projector" }
    ]
  },
  // "job-scout" was removed on purpose (2026-11-26): Omar's private job-search tool,
  // not shown publicly because it collects LinkedIn data.
  "moonlit-firefly-bloom": {
    title: "Moonlit Firefly Bloom",
    subtitle: "Browser-Native 2D Canvas Engine & Interactive Experience",
    year: "2026",
    client: "Independent Technical Demo",
    clientLogo: "/images/moonlit-gallery/game logo.png",
    clientLogoDark: "/images/moonlit-gallery/game logo.png",
    clientLogoClass: "h-20 md:h-24",
    primaryActionLabel: "View GitHub Repository",
    primaryActionHref: "https://github.com/omarabdulghani/Moonlit-Firefly-Bloom",
    role: "Game Engine Architect & Gameplay Programmer",
    description: "Moonlit Firefly Bloom is a sophisticated, high-performance **browser-native 2D canvas game** built from scratch using strict TypeScript and Vite with zero external runtime engines.",
    challenge: "Developing full-scale interactive rendering loops without heavy third-party engines (like Phaser or React) requires handling low-level canvas delta-timing, state management, particle pipelines, and collision calculations manually without dropping frames.",
    solution: "Architected a strict **state snapshot pattern** that fully isolates a 2,200+ line gameplay core from a 3,200+ line procedural 2D rendering pipeline. Deployed OpenAI Codex to optimize complex mathematical scaling formulas and multi-phase state machine transitions.",
    impact: "Achieved a zero-runtime-dependency interactive build that runs at a locked, stable frame rate. Built a complete responsive infrastructure mapping unique scaling laws and custom Web Audio API architectures across desktop, mobile, and tablet profiles.",
    tools: ["TypeScript", "HTML5 Canvas", "Vite", "Web Audio API", "Unidirectional Snapshot Architecture", "Antigravity IDE", "OpenAI Codex", "Suno AI", "ChatGPT Image 2.0"],
    deviceMockups: [
      {
        title: "Desktop Experience (Playable)",
        type: "desktop",
        mode: "interactive",
        orientation: "landscape",
        iframeSrc: "https://moonlit-firefly-bloom.vercel.app/",
        iframeTitle: "Moonlit Firefly Bloom Desktop",
        allowFullscreen: true,
        deferIframeUntilPlay: true
      },
      {
        title: "Mobile Experience (Playable)",
        type: "iphone",
        mode: "interactive",
        orientation: "portrait",
        iframeSrc: "https://moonlit-firefly-bloom.vercel.app/",
        iframeTitle: "Moonlit Firefly Bloom Mobile",
        allowFullscreen: true,
        deferIframeUntilPlay: true
      }
    ],
    image: "/images/moonlit-gallery/moonlit cover.jpg",
    galleryDesktop: [
      { src: "/images/moonlit-gallery/desktop screenshots/screenshot (1).png", title: "Game Start Screen" },
      { src: "/images/moonlit-gallery/desktop screenshots/screenshot (2).png", title: "Night 1: Initial Spawns" },
      { src: "/images/moonlit-gallery/desktop screenshots/screenshot (3).png", title: "Powerup Encounter: Energy" },
      { src: "/images/moonlit-gallery/desktop screenshots/screenshot (4).png", title: "Night 3: Moon Dash Unlock" },
      { src: "/images/moonlit-gallery/desktop screenshots/screenshot (5).png", title: "Night 4: Waxing Crescent Phase" },
      { src: "/images/moonlit-gallery/desktop screenshots/screenshot (6).png", title: "Hazard Encounter: Shadow Bloom" },
      { src: "/images/moonlit-gallery/desktop screenshots/screenshot (7).png", title: "Night 9: Full Moon Blessing" },
      { src: "/images/moonlit-gallery/desktop screenshots/screenshot (8).png", title: "Dense Entity Scaling & Moon Shield" }
    ],
    galleryMobile: [
      { src: "/images/moonlit-gallery/mobile screenshots/screenshot (1).jpeg", title: "Mobile UI: Virtual Joystick Active" },
      { src: "/images/moonlit-gallery/mobile screenshots/screenshot (2).jpeg", title: "Mobile UI: Moon Dash Cooldown" },
      { src: "/images/moonlit-gallery/mobile screenshots/screenshot (3).jpeg", title: "Mobile UI: Moon Shield Active" },
      { src: "/images/moonlit-gallery/mobile screenshots/screenshot (4).jpeg", title: "Mobile UI: Energy Powerup Collection" },
      { src: "/images/moonlit-gallery/mobile screenshots/screenshot (5).jpeg", title: "Mobile UI: Night 3 Progression" },
      { src: "/images/moonlit-gallery/mobile screenshots/screenshot (6).jpeg", title: "Mobile UI: Shadow Hazard & Powerups" },
      { src: "/images/moonlit-gallery/mobile screenshots/screenshot (7).jpeg", title: "Mobile UI: Full Moon Blessing Triggered" },
      { src: "/images/moonlit-gallery/mobile screenshots/screenshot (8).jpeg", title: "Mobile UI: Dense Entity Rendering" }
    ]
  }
};

function renderInlineWithBold(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    return <span key={key}>{part}</span>;
  });
}

function renderRichText(text: string) {
  const blocks = text
    .split(/\n{2,}/g)
    .map((block) => block.trim())
    .filter(Boolean);

  return blocks.map((block, blockIndex) => {
    const lines = block
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const isBulletList = lines.length > 1 && lines.every((line) => line.startsWith("- "));

    if (isBulletList) {
      return (
        <ul key={`block-${blockIndex}`} className="list-disc pl-5 space-y-2">
          {lines.map((line, lineIndex) => (
            <li key={`block-${blockIndex}-li-${lineIndex}`}>
              {renderInlineWithBold(
                line.replace(/^- /, ""),
                `block-${blockIndex}-li-${lineIndex}`
              )}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p key={`block-${blockIndex}`}>
        {lines.map((line, lineIndex) => (
          <span key={`block-${blockIndex}-line-${lineIndex}`}>
            {renderInlineWithBold(line, `block-${blockIndex}-line-${lineIndex}`)}
            {lineIndex < lines.length - 1 ? <br /> : null}
          </span>
        ))}
      </p>
    );
  });
}

function isPdfHref(href?: string): boolean {
  if (!href) return false;
  return /\.pdf(\?|$)/i.test(href);
}

function isVideoHref(href?: string): boolean {
  if (!href) return false;
  return /\.(mp4|webm|ogg|mov|m4v)(\?|$)/i.test(href);
}

export default function ProjectDetail() {
  const [match, params] = useRoute("/portfolio/:id");
  const [, setLocation] = useLocation();
  const galleryRef = useRef<ProjectGalleryHandle>(null);
  const { language, messages } = useLanguage();
  const isAr = language === "ar";
  const baseProjects = useProjects();
  const projectId = params?.id;
  const rawProject = projectId ? projectsData[projectId] : undefined;
  
  // Create a single source of truth for tags by merging from useProjects
  const project = rawProject ? {
    ...rawProject,
    tags: baseProjects.find(p => p.id === projectId)?.tags || rawProject.tags || []
  } : undefined;
  const isTheraNeckEcommerce = projectId === "theraneck-ecommerce";
  const isMoesTuinen = projectId === "moes-tuinen";
  const isAmstelhofConnect = projectId === "amstelhof-connect";
  const isPatronApp = projectId === "patronapp";
  const isPpheHotel = projectId === "pphe-hotel";
  const isProDetailing = projectId === "pro-detailing";
  const isHallenCity = projectId === "hallencity";
  const isBurningManCampaign = projectId === "burning-man-campaign";
  const isStreamingEmotionsValuePlan = projectId === "streaming-emotions-value-plan";
  const isBeexExportStrategy = projectId === "beex-export-strategy";
  const isBalconyX = projectId === "balcony-x";
  const isDamascene = projectId === "damascene-house";
  const isLindehof = projectId === "lindehof-ai-assistant";
  const isMoonlit = projectId === "moonlit-firefly-bloom";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  useEffect(() => {
    if (!projectId || !project) return;

    trackEvent("project_view", {
      project_id: projectId,
      project_title: project.title,
    });
  }, [projectId, project]);

  if (!match || !project) {
    return <NotFound />;
  }

  const localizedProject = isTheraNeckEcommerce
    ? {
        ...project,
        title: messages.projectDetails.theraNeckEcommerce.title,
        subtitle: messages.projectDetails.theraNeckEcommerce.subtitle,
        description: messages.projectDetails.theraNeckEcommerce.description,
        challenge: messages.projectDetails.theraNeckEcommerce.challenge,
        solution: messages.projectDetails.theraNeckEcommerce.solution,
        impact: messages.projectDetails.theraNeckEcommerce.impact,
        role: messages.projectDetails.theraNeckEcommerce.role,
        tools: messages.projectDetails.theraNeckEcommerce.tools,
        solutionSections: messages.projectDetails.theraNeckEcommerce.solutionSections,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string> = {
            "Storefront Hero":
              messages.projectDetails.theraNeckEcommerce.galleryTitles?.storefrontHero ?? item.title,
          };

          const nextTitle = item.title ? translatedTitles[item.title] ?? item.title : item.title;

          return {
            ...item,
            title: nextTitle,
            alt: nextTitle ?? item.alt,
          };
        }),
      }
    : isMoesTuinen
    ? {
        ...project,
        subtitle: messages.projectDetails.moesTuinen.subtitle,
        description: messages.projectDetails.moesTuinen.description,
        challenge: messages.projectDetails.moesTuinen.challenge,
        solution: messages.projectDetails.moesTuinen.solution,
        impact: messages.projectDetails.moesTuinen.impact,
        role: messages.projectDetails.moesTuinen.role,
        primaryActionLabel: messages.projectDetails.moesTuinen.primaryActionLabel,
        demoVideoLabel: messages.projectDetails.moesTuinen.demoVideoLabel,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "Introduction Video": messages.projectDetails.moesTuinen.galleryTitles?.introductionVideo,
            "Pop-up Stand Design Video": messages.projectDetails.moesTuinen.galleryTitles?.popUpStandDesignVideo,
            "Meet Cansu": messages.projectDetails.moesTuinen.galleryTitles?.meetCansu,
            "Meet Jasper": messages.projectDetails.moesTuinen.galleryTitles?.meetJasper,
            "Meet Margret": messages.projectDetails.moesTuinen.galleryTitles?.meetMargret,
            "Meet Sascha": messages.projectDetails.moesTuinen.galleryTitles?.meetSascha,
            "Grow Kit Giveaway": messages.projectDetails.moesTuinen.galleryTitles?.growKitGiveaway,
            "Grow Kit Giveaway Production": messages.projectDetails.moesTuinen.galleryTitles?.growKitGiveawayProduction,
            "Grow Kit Contents": messages.projectDetails.moesTuinen.galleryTitles?.growKitContents,
            "Pop-up Stand Design": messages.projectDetails.moesTuinen.galleryTitles?.popUpStandDesign,
            "Poster Design": messages.projectDetails.moesTuinen.galleryTitles?.posterDesign,
            "Deliverables, Project Timeline & Budget": messages.projectDetails.moesTuinen.galleryTitles?.deliverablesTimelineBudget,
          };

          return {
            ...item,
            title: item.title ? translatedTitles[item.title] ?? item.title : item.title,
          };
        }),
      }
    : isAmstelhofConnect
    ? {
        ...project,
        subtitle: messages.projectDetails.amstelhofConnect.subtitle,
        description: messages.projectDetails.amstelhofConnect.description,
        challenge: messages.projectDetails.amstelhofConnect.challenge,
        solution: messages.projectDetails.amstelhofConnect.solution,
        impact: messages.projectDetails.amstelhofConnect.impact,
        primaryActionLabel: messages.projectDetails.amstelhofConnect.primaryActionLabel,
        demoVideoLabel: messages.projectDetails.amstelhofConnect.demoVideoLabel,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "Members Center": messages.projectDetails.amstelhofConnect.galleryTitles?.membersCenter,
            "Main Dashboard": messages.projectDetails.amstelhofConnect.galleryTitles?.mainDashboard,
            "Amstelhof Connect End Presentation": messages.projectDetails.amstelhofConnect.galleryTitles?.endPresentation,
          };

          return {
            ...item,
            title: item.title ? translatedTitles[item.title] ?? item.title : item.title,
          };
        }),
      }
    : isPatronApp
    ? {
        ...project,
        subtitle: messages.projectDetails.patronApp.subtitle,
        description: messages.projectDetails.patronApp.description,
        challenge: messages.projectDetails.patronApp.challenge,
        solution: messages.projectDetails.patronApp.solution,
        impact: messages.projectDetails.patronApp.impact,
        primaryActionLabel: messages.projectDetails.patronApp.primaryActionLabel,
        demoVideoLabel: messages.projectDetails.patronApp.demoVideoLabel,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "PatronApp Promo 1": messages.projectDetails.patronApp.galleryTitles?.promo1,
            "PatronApp Promo 2": messages.projectDetails.patronApp.galleryTitles?.promo2,
            "PatronApp Visual": messages.projectDetails.patronApp.galleryTitles?.visual,
            "End Report - PatronApp": messages.projectDetails.patronApp.galleryTitles?.endReport,
            "Debriefing Report": messages.projectDetails.patronApp.galleryTitles?.debriefingReport,
          };

          return {
            ...item,
            title: item.title ? translatedTitles[item.title] ?? item.title : item.title,
          };
        }),
      }
    : isPpheHotel
    ? {
        ...project,
        subtitle: messages.projectDetails.ppheHotel.subtitle,
        description: messages.projectDetails.ppheHotel.description,
        challenge: messages.projectDetails.ppheHotel.challenge,
        solution: messages.projectDetails.ppheHotel.solution,
        impact: messages.projectDetails.ppheHotel.impact,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "Booking Panel Improvement":
              messages.projectDetails.ppheHotel.galleryTitles?.bookingPanelImprovement,
            "Park Plaza M&E Panel Improvement":
              messages.projectDetails.ppheHotel.galleryTitles?.parkPlazaPanelImprovement,
            "art'otel Booking Panel Mobile Improvement":
              messages.projectDetails.ppheHotel.galleryTitles?.artotelBookingPanelMobileImprovement,
            "art'otel Destinations Desktop Improvement":
              messages.projectDetails.ppheHotel.galleryTitles?.artotelDestinationsDesktopImprovement,
            "art'otel Destinations Mobile Improvement":
              messages.projectDetails.ppheHotel.galleryTitles?.artotelDestinationsMobileImprovement,
            "Personal Development Report 1":
              messages.projectDetails.ppheHotel.galleryTitles?.personalDevelopmentReport1,
            "Personal Development Report 2":
              messages.projectDetails.ppheHotel.galleryTitles?.personalDevelopmentReport2,
          };

          return {
            ...item,
            title: item.title ? translatedTitles[item.title] ?? item.title : item.title,
          };
        }),
      }
    : isProDetailing
    ? {
        ...project,
        subtitle: messages.projectDetails.proDetailing.subtitle,
        description: messages.projectDetails.proDetailing.description,
        challenge: messages.projectDetails.proDetailing.challenge,
        solution: messages.projectDetails.proDetailing.solution,
        impact: messages.projectDetails.proDetailing.impact,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "Imrpoved UI/UX visual":
              messages.projectDetails.proDetailing.galleryTitles?.improvedUiUxVisual,
          };

          return {
            ...item,
            title: item.title ? translatedTitles[item.title] ?? item.title : item.title,
          };
        }),
      }
    : isHallenCity
    ? {
        ...project,
        subtitle: messages.projectDetails.hallenCity.subtitle,
        description: messages.projectDetails.hallenCity.description,
        challenge: messages.projectDetails.hallenCity.challenge,
        solution: messages.projectDetails.hallenCity.solution,
        impact: messages.projectDetails.hallenCity.impact,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "HallenCity+ App Visual":
              messages.projectDetails.hallenCity.galleryTitles?.appVisual,
          };

          return {
            ...item,
            title: item.title ? translatedTitles[item.title] ?? item.title : item.title,
          };
        }),
      }
    : isBurningManCampaign
    ? {
        ...project,
        title: messages.projectDetails.burningManCampaign.title,
        subtitle: messages.projectDetails.burningManCampaign.subtitle,
        description: messages.projectDetails.burningManCampaign.description,
        challenge: messages.projectDetails.burningManCampaign.challenge,
        solution: messages.projectDetails.burningManCampaign.solution,
        impact: messages.projectDetails.burningManCampaign.impact,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "Burning Man's Designed Poster":
              messages.projectDetails.burningManCampaign.galleryTitles?.designedPoster,
            "Brand Positioning Report":
              messages.projectDetails.burningManCampaign.galleryTitles?.brandPositioningReport,
            "Event Promotion Research":
              messages.projectDetails.burningManCampaign.galleryTitles?.eventPromotionResearch,
            "Socially Engaged Event Research":
              messages.projectDetails.burningManCampaign.galleryTitles?.sociallyEngagedEventResearch,
          };

          return {
            ...item,
            title: item.title ? translatedTitles[item.title] ?? item.title : item.title,
          };
        }),
      }
    : isStreamingEmotionsValuePlan
    ? {
        ...project,
        title: messages.projectDetails.streamingEmotionsValuePlan.title,
        subtitle: messages.projectDetails.streamingEmotionsValuePlan.subtitle,
        description: messages.projectDetails.streamingEmotionsValuePlan.description,
        challenge: messages.projectDetails.streamingEmotionsValuePlan.challenge,
        solution: messages.projectDetails.streamingEmotionsValuePlan.solution,
        impact: messages.projectDetails.streamingEmotionsValuePlan.impact,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "Data Analysis Report (Arcando)":
              messages.projectDetails.streamingEmotionsValuePlan.galleryTitles?.dataAnalysisReport,
            "Value Creation Report 1":
              messages.projectDetails.streamingEmotionsValuePlan.galleryTitles?.valueCreationReport1,
            "Value Creation Report 2":
              messages.projectDetails.streamingEmotionsValuePlan.galleryTitles?.valueCreationReport2,
          };

          return {
            ...item,
            title: item.title ? translatedTitles[item.title] ?? item.title : item.title,
          };
        }),
      }
    : isBeexExportStrategy
    ? {
        ...project,
        title: messages.projectDetails.beexExportStrategy.title,
        subtitle: messages.projectDetails.beexExportStrategy.subtitle,
        description: messages.projectDetails.beexExportStrategy.description,
        challenge: messages.projectDetails.beexExportStrategy.challenge,
        solution: messages.projectDetails.beexExportStrategy.solution,
        impact: messages.projectDetails.beexExportStrategy.impact,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "Export Research":
              messages.projectDetails.beexExportStrategy.galleryTitles?.exportResearch,
            "Export Plan":
              messages.projectDetails.beexExportStrategy.galleryTitles?.exportPlan,
            "Financial Export Plan (Excel File)":
              messages.projectDetails.beexExportStrategy.galleryTitles?.financialExportPlan,
          };

          return {
            ...item,
            title: item.title ? translatedTitles[item.title] ?? item.title : item.title,
          };
        }),
      }
    : isLindehof
    ? {
        ...project,
        title: messages.projectDetails.lindehof.title,
        subtitle: messages.projectDetails.lindehof.subtitle,
        role: messages.projectDetails.lindehof.role,
        client: messages.projectDetails.lindehof.client,
        primaryActionLabel: messages.projectDetails.lindehof.primaryActionLabel,
        description: messages.projectDetails.lindehof.description,
        challenge: messages.projectDetails.lindehof.challenge,
        solution: messages.projectDetails.lindehof.solution,
        impact: messages.projectDetails.lindehof.impact,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "Answering a Price Question": messages.projectDetails.lindehof.galleryTitles?.chatEn,
            "Answering in Dutch": messages.projectDetails.lindehof.galleryTitles?.chatNl,
            "Arabic, Right to Left": messages.projectDetails.lindehof.galleryTitles?.chatAr,
            "Refusing a Role Change": messages.projectDetails.lindehof.galleryTitles?.guardrail,
            "On a Phone": messages.projectDetails.lindehof.galleryTitles?.mobile,
            "The Club Website": messages.projectDetails.lindehof.galleryTitles?.home,
          };

          const nextTitle = item.title ? translatedTitles[item.title] ?? item.title : item.title;

          return {
            ...item,
            title: nextTitle,
            alt: nextTitle ?? item.alt,
          };
        }),
      }
    : isDamascene
    ? {
        ...project,
        title: messages.projectDetails.damascene.title,
        subtitle: messages.projectDetails.damascene.subtitle,
        role: messages.projectDetails.damascene.role,
        client: messages.projectDetails.damascene.client,
        primaryActionLabel: messages.projectDetails.damascene.primaryActionLabel,
        demoVideoLabel: messages.projectDetails.damascene.demoVideoLabel,
        description: messages.projectDetails.damascene.description,
        challenge: messages.projectDetails.damascene.challenge,
        solution: messages.projectDetails.damascene.solution,
        impact: messages.projectDetails.damascene.impact,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "Damascus: The Film": messages.projectDetails.damascene.galleryTitles?.film,
            "The Lane Outside the House": messages.projectDetails.damascene.galleryTitles?.lane,
            "Courtyard by Day": messages.projectDetails.damascene.galleryTitles?.courtyardDay,
            "Courtyard at Night": messages.projectDetails.damascene.galleryTitles?.courtyardNight,
            "The Liwan in the Evening": messages.projectDetails.damascene.galleryTitles?.liwanEvening,
            "Pouring Arabic Coffee": messages.projectDetails.damascene.galleryTitles?.coffeePour,
            "The Water Wheel Square": messages.projectDetails.damascene.galleryTitles?.waterWheel,
            "The Covered Souq": messages.projectDetails.damascene.galleryTitles?.souq,
            "The Khan, Inspired by Khan As'ad Pasha": messages.projectDetails.damascene.galleryTitles?.khan,
            "The Souq Street at Night": messages.projectDetails.damascene.galleryTitles?.souqStreetNight,
            "The Mosque Square": messages.projectDetails.damascene.galleryTitles?.mosqueSquare,
            "The Same Square in Low-Poly Triangles": messages.projectDetails.damascene.galleryTitles?.lowPoly,
            "Nawfara Café": messages.projectDetails.damascene.galleryTitles?.nawfaraCafe,
            "Shadow Theatre": messages.projectDetails.damascene.galleryTitles?.shadowTheatre,
            "The Storyteller's Corner": messages.projectDetails.damascene.galleryTitles?.storyteller,
            "One of the 45 Stories": messages.projectDetails.damascene.galleryTitles?.infoCard,
          };

          const nextTitle = item.title ? translatedTitles[item.title] ?? item.title : item.title;

          return {
            ...item,
            title: nextTitle,
            alt: nextTitle ?? item.alt,
          };
        }),
      }
    : isBalconyX
    ? {
        ...project,
        title: messages.projectDetails.balconyX.title,
        subtitle: messages.projectDetails.balconyX.subtitle,
        role: messages.projectDetails.balconyX.role,
        client: messages.projectDetails.balconyX.client,
        primaryActionLabel: messages.projectDetails.balconyX.primaryActionLabel,
        demoVideoLabel: messages.projectDetails.balconyX.demoVideoLabel,
        description: messages.projectDetails.balconyX.description,
        challenge: messages.projectDetails.balconyX.challenge,
        solution: messages.projectDetails.balconyX.solution,
        impact: messages.projectDetails.balconyX.impact,
        gallery: project.gallery?.map((item: any) => {
          if (!item || typeof item === "string") return item;

          const translatedTitles: Record<string, string | undefined> = {
            "World Walkthrough Reel": messages.projectDetails.balconyX.galleryTitles?.walkthroughReel,
            "Balcony Lounge": messages.projectDetails.balconyX.galleryTitles?.balconyLounge,
            "Table for Two": messages.projectDetails.balconyX.galleryTitles?.tableForTwo,
            "Playable Piano": messages.projectDetails.balconyX.galleryTitles?.playablePiano,
            "Balcony World Kiosk": messages.projectDetails.balconyX.galleryTitles?.worldKiosk,
            "Drone Show": messages.projectDetails.balconyX.galleryTitles?.droneShow,
            "Rooftop Cinema": messages.projectDetails.balconyX.galleryTitles?.rooftopCinema,
            "Rooftop Fireplace": messages.projectDetails.balconyX.galleryTitles?.rooftopFireplace,
            "Weather: Snow": messages.projectDetails.balconyX.galleryTitles?.weatherSnow,
            "Fireplace in the Snow": messages.projectDetails.balconyX.galleryTitles?.fireplaceInSnow,
            "Weather: Fog": messages.projectDetails.balconyX.galleryTitles?.weatherFog,
            "Glass Elevator": messages.projectDetails.balconyX.galleryTitles?.glassElevator,
            "Celebrations (Birthday Mode)": messages.projectDetails.balconyX.galleryTitles?.celebrations,
            "Arrival & Welcome Guide": messages.projectDetails.balconyX.galleryTitles?.welcomeGuide,
            "Balcony Projector": messages.projectDetails.balconyX.galleryTitles?.balconyProjector,
          };

          const nextTitle = item.title ? translatedTitles[item.title] ?? item.title : item.title;

          return {
            ...item,
            title: nextTitle,
            alt: nextTitle ?? item.alt,
          };
        }),
      }
    : isMoonlit
    ? {
        ...project,
        title: messages.projectDetails.moonlit.title,
        subtitle: messages.projectDetails.moonlit.subtitle,
        role: messages.projectDetails.moonlit.role,
        description: messages.projectDetails.moonlit.description,
        challenge: messages.projectDetails.moonlit.challenge,
        solution: messages.projectDetails.moonlit.solution,
        impact: messages.projectDetails.moonlit.impact,
        metrics: messages.projectDetails.moonlit.metrics,
      }
    : project;

  // Auto-translate common CTA labels for Arabic if present
  if (isAr && localizedProject.primaryActionLabel) {
    if (localizedProject.primaryActionLabel.includes("GitHub")) {
      localizedProject.primaryActionLabel = messages.projectDetails.common.viewGithubRepo || "عرض مستودع GitHub";
    } else if (localizedProject.primaryActionLabel.includes("Adobe XD")) {
      localizedProject.primaryActionLabel = messages.projectDetails.common.viewAdobeXdPrototype || "عرض النموذج الأولي في Adobe XD";
    }
  }

  const common = messages.projectDetails.common;
  const currentIndex = baseProjects.findIndex((item) => item.id === projectId);
  const next = currentIndex >= 0 && baseProjects.length > 1 ? baseProjects[(currentIndex + 1) % baseProjects.length] : undefined;
  return (
    <Layout>
      <CaseStudyLayout
        projectId={projectId ?? ""}
        project={project}
        p={localizedProject}
        labels={common}
        clientLabel={
          (isTheraNeckEcommerce || isMoonlit || isBalconyX ? common.project : common.client) ?? "Client"
        }
        backLabel={common.backToPortfolio}
        letsTalkLabel={messages.nav.letsTalk}
        galleryRef={galleryRef}
        renderRichText={renderRichText}
        isPdfHref={isPdfHref}
        isVideoHref={isVideoHref}
        nextProject={next ? { id: next.id, title: next.title, image: next.image, category: next.category } : undefined}
        onExitToPortfolio={() => {
          trackEvent("cta_click", { location: "project_prototype", label: "back_to_portfolio", project_id: projectId ?? null });
          setLocation("/portfolio/");
        }}
      />
    </Layout>
  );
}
