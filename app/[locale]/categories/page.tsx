import { useTranslations } from "next-intl";
import { CategoriesGrid } from "@/features/categories/categories-grid";
import { CategoryCardProps } from "@/features/categories/category-card";

export default function CategoriesPage() {
  const t = useTranslations("categories");

  const categories: CategoryCardProps[] = [
    {
      id: "luxury",
      name: t("items.luxury.name"),
      slug: "luxury-collection",
      image: "/watches/richard.png",
      productCount: 85,
      badge: {
        text: t("badge.trending"),
        variant: "default",
      },
    },
    {
      id: "digital",
      name: t("items.digital.name"),
      slug: "digital-watches",
      image: "/watches/omega.png",
      productCount: 42,
    },
    {
      id: "limited",
      name: t("items.limited.name"),
      slug: "limited-edition",
      image: "/watches/patek1.png",
      productCount: 12,
      badge: {
        text: t("badge.newArrival"),
        variant: "secondary",
      },
    },
    {
      id: "classic",
      name: t("items.classic.name"),
      slug: "classic-collection",
      image: "/watches/rolex.png",
      productCount: 64,
    },
    {
      id: "sport",
      name: t("items.sport.name"),
      slug: "sport-series",
      image: "/watches/jacob.png",
      productCount: 28,
      badge: {
        text: t("badge.trending"),
        variant: "default",
      },
    },
    {
      id: "smart",
      name: t("items.smart.name"),
      slug: "smart-watches",
      image: "/watches/rollii.png",
      productCount: 56,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
      {/* Hero Section */}
      <div className="container px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-r from-primary via-purple-600 to-primary bg-clip-text text-transparent">
            {t("pageTitle")}
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t("pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="container px-4 sm:px-6 pb-16 sm:pb-20 lg:pb-24">
        <CategoriesGrid categories={categories} />
      </div>
    </div>
  );
}
