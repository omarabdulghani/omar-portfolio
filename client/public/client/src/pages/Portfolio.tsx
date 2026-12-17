import Layout from "@/components/Layout";
import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n";
import { useState } from "react";
import { useProjects, type ProjectCategoryKey } from "@/hooks/useProjects";

const CANONICAL_CATEGORY_ORDER: ProjectCategoryKey[] = [
  "interactive-xr",
  "software-engineering",
  "ux-ui-product-design",
  "digital-marketing-ecommerce",
  "creative-strategy-branding",
];

export default function Portfolio() {
  const { messages } = useLanguage();
  const [filter, setFilter] = useState("all");

  const projects = useProjects();

  const projectCategoryMap = new Map<string, string>(
    projects.map((project) => [project.categoryValue, project.category])
  );
  const orderedCategoryValues = [
    ...CANONICAL_CATEGORY_ORDER.filter((key) => projectCategoryMap.has(key)),
    ...Array.from(projectCategoryMap.keys()).filter(
      (key) => !CANONICAL_CATEGORY_ORDER.includes(key as ProjectCategoryKey)
    ),
  ];

  const categories = [
    { value: "all", label: messages.portfolio.filters.all },
    ...orderedCategoryValues.map((value) => ({
      value,
      label: projectCategoryMap.get(value)!,
    })),
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(project => project.categoryValue === filter || project.tagValues.includes(filter));

  return (
    <Layout>
      <section className="py-20 relative">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              {messages.portfolio.hero.titlePrefix} <span className="text-primary">{messages.portfolio.hero.titleHighlight}</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              {messages.portfolio.hero.description}
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <Button
                key={cat.value}
                variant={filter === cat.value ? "default" : "outline"}
                onClick={() => {
                  if (filter !== cat.value) {
                    trackEvent("portfolio_filter_select", { filter: cat.value });
                  }
                  setFilter(cat.value);
                }}
                className="rounded-full"
              >
                {cat.label}
              </Button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                {...project}
                analyticsContext="portfolio_grid"
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
