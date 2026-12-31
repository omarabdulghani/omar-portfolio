import { useLanguage } from "@/lib/i18n";

export type ProjectCategoryKey =
  | "interactive-xr"
  | "software-engineering"
  | "ux-ui-product-design"
  | "digital-marketing-ecommerce"
  | "creative-strategy-branding";

export interface ProjectMetadata {
  id: string;
  title: string;
  categoryValue: ProjectCategoryKey;
  category: string;
  image: string;
  imageClassName?: string;
  description: string;
  tags: string[];
  tagValues: string[];
}

type ProjectDefinition = Omit<ProjectMetadata, "category">;

export function useProjects(): ProjectMetadata[] {
  const { messages } = useLanguage();

  const categoryLabels: Record<ProjectCategoryKey, string> = {
    "interactive-xr": messages.portfolio.filters.interactiveXr,
    "software-engineering": messages.portfolio.filters.softwareEngineering,
    "ux-ui-product-design": messages.portfolio.filters.uxUiProductDesign,
    "digital-marketing-ecommerce": messages.portfolio.filters.digitalMarketingEcommerce,
    "creative-strategy-branding": messages.portfolio.filters.creativeStrategyBranding,
  };

  const definitions: ProjectDefinition[] = [
    {
      id: "damascene-house",
      title: messages.projectDetails.damascene.title,
      categoryValue: "interactive-xr",
      image: "/images/damascene-gallery/card.jpg",
      description: messages.portfolio.projects.damascene.description,
      tags: [
        messages.portfolio.tags.socialVr,
        messages.portfolio.tags.worldDesign,
        messages.portfolio.tags.interactionDesign,
        messages.portfolio.tags.culturalHeritage,
      ],
      tagValues: ["social-vr", "world-design", "interaction-design", "cultural-heritage"],
    },
    {
      id: "balcony-x",
      title: "Balcony X 2.0",
      categoryValue: "interactive-xr",
      image: "/images/balcony-x-gallery/card.jpg",
      description: messages.portfolio.projects.balconyX.description,
      tags: [
        messages.portfolio.tags.socialVr,
        messages.portfolio.tags.worldDesign,
        messages.portfolio.tags.unity,
        messages.portfolio.tags.aiAssisted,
      ],
      tagValues: ["social-vr", "world-design", "unity", "ai-assisted"],
    },
    {
      id: "patronapp",
      title: messages.projectDetails.patronApp?.title || "PatronApp",
      categoryValue: "ux-ui-product-design",
      image: "/images/project-patronapp.jpg",
      description: messages.portfolio.projects.patronApp.description,
      tags: [
        messages.portfolio.tags.uxUi,
        messages.portfolio.tags.uxResearch,
        messages.portfolio.tags.appConcept,
        messages.portfolio.tags.prototyping,
      ],
      tagValues: ["ux-ui-design", "ux-research", "app-concept", "prototyping"],
    },
    {
      id: "moes-tuinen",
      title: messages.projectDetails.moesTuinen?.title || "MOES Tuinen",
      categoryValue: "creative-strategy-branding",
      image: "/images/project-moes-tuinen.jpg",
      description: messages.portfolio.projects.moesTuinen.description,
      tags: [
        messages.portfolio.tags.brandActivation,
        messages.portfolio.tags.designResearch,
        messages.portfolio.tags.socialMedia,
        messages.portfolio.tags.campaignStrategy,
      ],
      tagValues: ["brand-activation", "design-research", "social-media", "campaign-strategy"],
    },
    {
      id: "pphe-hotel",
      title: messages.projectDetails.ppheHotel?.title || "PPHE Hotel Group",
      categoryValue: "ux-ui-product-design",
      image: "/images/pphe-project.jpg",
      description: messages.portfolio.projects.ppheHotel.description,
      tags: [
        messages.portfolio.tags.uxUi,
        messages.portfolio.tags.conversionOptimization,
        messages.portfolio.tags.abTesting,
        messages.portfolio.tags.technicalSeo,
      ],
      tagValues: ["ux-ui-design", "conversion-optimization", "ab-testing", "technical-seo"],
    },
    {
      id: "amstelhof-connect",
      title: messages.projectDetails.amstelhofConnect?.title || "Amstelhof Connect",
      categoryValue: "ux-ui-product-design",
      image: "/images/project-amstelhof-connect.jpg",
      description: messages.portfolio.projects.amstelhofConnect.description,
      tags: [
        messages.portfolio.tags.uxUi,
        messages.portfolio.tags.uxResearch,
        messages.portfolio.tags.appConcept,
        messages.portfolio.tags.serviceDesign,
      ],
      tagValues: ["ux-ui-design", "ux-research", "app-concept", "service-design"],
    },
    {
      id: "moonlit-firefly-bloom",
      title: messages.projectDetails.moonlit?.title || "Moonlit Firefly Bloom",
      categoryValue: "software-engineering",
      image: "/images/moonlit-gallery/moonlit cover.jpg",
      description: messages.portfolio.projects.moonlit.description,
      tags: [
        messages.portfolio.tags.typeScript,
        messages.portfolio.tags.engineArchitecture,
        messages.portfolio.tags.productDesign,
        messages.portfolio.tags.aiAssisted,
      ],
      tagValues: ["typescript", "engine-architecture", "product-design", "ai-assisted"],
    },
    {
      id: "lindehof-ai-assistant",
      title: messages.projectDetails.lindehof.title,
      categoryValue: "software-engineering",
      image: "/images/lindehof-gallery/card.jpg",
      description: messages.portfolio.projects.lindehof.description,
      tags: [
        messages.portfolio.tags.aiAssistant,
        messages.portfolio.tags.conversationDesign,
        messages.portfolio.tags.guardrails,
        messages.portfolio.tags.multilingual,
      ],
      tagValues: ["ai-assistant", "conversation-design", "guardrails", "multilingual"],
    },
    {
      id: "hallencity",
      title: messages.projectDetails.hallenCity?.title || "HallenCity+",
      categoryValue: "ux-ui-product-design",
      image: "/images/hallen-city-app.png",
      imageClassName: "object-top scale-[1.03]",
      description: messages.portfolio.projects.hallenCity.description,
      tags: [
        messages.portfolio.tags.uxUi,
        messages.portfolio.tags.uxResearch,
        messages.portfolio.tags.appConcept,
        messages.portfolio.tags.inclusiveDesign,
      ],
      tagValues: ["ux-ui-design", "ux-research", "app-concept", "inclusive-design"],
    },
    {
      id: "pro-detailing",
      title: messages.projectDetails.proDetailing?.title || "Pro Detailing",
      categoryValue: "digital-marketing-ecommerce",
      image: "/images/pro-detaling-project.jpg",
      description: messages.portfolio.projects.proDetailing.description,
      tags: [
        messages.portfolio.tags.digitalMarketing,
        messages.portfolio.tags.uxUi,
        messages.portfolio.tags.conversionOptimization,
        messages.portfolio.tags.seo,
      ],
      tagValues: ["digital-marketing", "ux-ui-design", "conversion-optimization", "seo"],
    },
    {
      id: "theraneck-ecommerce",
      title: messages.projectDetails.theraNeckEcommerce?.title || "TheraNeck | E-commerce Product",
      categoryValue: "digital-marketing-ecommerce",
      image: "/images/theraneck-gallery/theraneck%20thumbnail-updated.jpg",
      description: messages.portfolio.projects.theraNeckEcommerce.description,
      tags: [
        messages.portfolio.tags.eCommerce,
        messages.portfolio.tags.conversionOptimization,
        messages.portfolio.tags.productValidation,
        messages.portfolio.tags.behaviouralAnalytics,
      ],
      tagValues: ["e-commerce", "conversion-optimization", "product-validation", "behavioural-analytics"],
    },
    {
      id: "streaming-emotions-value-plan",
      title: messages.projectDetails.streamingEmotionsValuePlan?.title || "Jacob Drescher Value Plan",
      categoryValue: "creative-strategy-branding",
      image: "/images/jacobdrescher.jpg",
      description: messages.portfolio.projects.streamingEmotionsValuePlan.description,
      tags: [
        messages.portfolio.tags.musicStrategy,
        messages.portfolio.tags.audienceInsights,
        messages.portfolio.tags.valueCreation,
        messages.portfolio.tags.marketResearch,
      ],
      tagValues: ["music-strategy", "audience-insights", "value-creation", "market-research"],
    },
    {
      id: "beex-export-strategy",
      title: messages.projectDetails.beexExportStrategy?.title || "BEEX Export Strategy",
      categoryValue: "creative-strategy-branding",
      image: "/images/beex.jpg",
      description: messages.portfolio.projects.beexExportStrategy.description,
      tags: [
        messages.portfolio.tags.exportStrategy,
        messages.portfolio.tags.financialPlanning,
        messages.portfolio.tags.marketResearch,
        messages.portfolio.tags.swotPestle,
      ],
      tagValues: ["export-strategy", "financial-planning", "market-research", "swot-pestle"],
    },
    {
      id: "burning-man-campaign",
      title: messages.projectDetails.burningManCampaign?.title || "Burning Man Brand Positioning",
      categoryValue: "creative-strategy-branding",
      image: "/images/burningman.jpg",
      description: messages.portfolio.projects.burningManCampaign.description,
      tags: [
        messages.portfolio.tags.brandPositioning,
        messages.portfolio.tags.audienceResearch,
        messages.portfolio.tags.eventPromotion,
        messages.portfolio.tags.posterDesign,
      ],
      tagValues: ["brand-positioning", "audience-research", "event-promotion", "poster-design"],
    },
  ];

  return definitions.map((project) => ({
    ...project,
    category: categoryLabels[project.categoryValue],
  }));
}
