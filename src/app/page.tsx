import { Fragment } from "react";
import { FeatureSection } from "@/components/feature/FeatureSection";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/layout/Hero";
import { HotbarNav } from "@/components/layout/HotbarNav";
import { season3 } from "@/content/season-3";

export default function Home() {
  const navItems = season3.map((f) => ({ id: f.id, label: f.navLabel, icon: f.icon }));

  return (
    <>
      <Hero />
      <HotbarNav items={navItems} />
      <main>
        {season3.map((feature, index) => (
          <Fragment key={feature.id}>
            {index > 0 && <div className="block-divider" aria-hidden="true" />}
            <FeatureSection feature={feature} index={index} />
          </Fragment>
        ))}
      </main>
      <Footer />
    </>
  );
}
