import { useTranslations } from "next-intl";
import { BrandShowcase } from "@/features/brands/brand-showcase";

export default function BrandsPage() {
  const t = useTranslations("brands");

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-background to-secondary/10">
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
      </div>

      {/* Brand Showcases */}
      <div className="space-y-0">
        {/* Rolex Collection */}
        <BrandShowcase
          id="rolex"
          badge={t("rolex.badge")}
          productCount={t("rolex.count")}
          title={t("rolex.title")}
          subtitle={t("rolex.subtitle")}
          description={t("rolex.description")}
          quote={{
            text: t("rolex.quote"),
            author: t("rolex.author"),
            title: t("rolex.authorTitle"),
          }}
          highlights={{
            title: t("rolex.highlightsTitle"),
            items: [
              t("rolex.highlights.movement"),
              t("rolex.highlights.complications"),
              t("rolex.highlights.edition"),
              t("rolex.highlights.techniques"),
            ],
          }}
          buttonText={t("rolex.button")}
          buttonLink="/shop?brand=rolex"
          images={{
            main: "/watches/rolex.png",
            secondary: "/watches/richard.png",
          }}
          layout="right"
          className="bg-background"
        />

        {/* Omega Series */}
        <BrandShowcase
          id="omega"
          productCount={t("omega.count")}
          title={t("omega.title")}
          subtitle={t("omega.subtitle")}
          description={t("omega.description")}
          highlights={{
            title: t("omega.highlightsTitle"),
            items: [
              t("omega.highlights.materials"),
              t("omega.highlights.aesthetics"),
              t("omega.highlights.features"),
              t("omega.highlights.excellence"),
            ],
          }}
          buttonText={t("omega.button")}
          buttonLink="/shop?brand=omega"
          images={{
            main: "/watches/omega.png",
            secondary: "/watches/patek1.png",
          }}
          layout="left"
          className="bg-secondary/5"
        />

        {/* Casio Innovation */}
        <BrandShowcase
          id="casio"
          productCount={t("casio.count")}
          title={t("casio.title")}
          subtitle={t("casio.subtitle")}
          description={t("casio.description")}
          highlights={{
            title: t("casio.highlightsTitle"),
            items: [
              t("casio.highlights.durability"),
              t("casio.highlights.technology"),
              t("casio.highlights.variety"),
              t("casio.highlights.value"),
            ],
          }}
          buttonText={t("casio.button")}
          buttonLink="/shop?brand=casio"
          images={{
            main: "/watches/jacob.png",
            secondary: "/watches/rollii.png",
          }}
          layout="right"
          className="bg-background"
        />

        {/* Tissot Elegance */}
        <BrandShowcase
          id="tissot"
          productCount={t("tissot.count")}
          title={t("tissot.title")}
          subtitle={t("tissot.subtitle")}
          description={t("tissot.description")}
          highlights={{
            title: t("tissot.highlightsTitle"),
            items: [
              t("tissot.highlights.precision"),
              t("tissot.highlights.design"),
              t("tissot.highlights.heritage"),
              t("tissot.highlights.innovation"),
            ],
          }}
          buttonText={t("tissot.button")}
          buttonLink="/shop?brand=tissot"
          images={{
            main: "/watches/patek1.png",
            secondary: "/watches/omega.png",
          }}
          layout="left"
          className="bg-secondary/5"
        />
      </div>
    </div>
  );
}
