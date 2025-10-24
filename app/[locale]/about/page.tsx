import { SuccessStory } from '@/features/about/success-story';
import { WhyChooseUs } from '@/features/about/why-choose-us';
import { OurValues } from '@/features/about/our-values';
import { Testimonials } from '@/features/about/testimonials';

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Success Story Section */}
      <SuccessStory />
      
      {/* Why Choose Us Section */}
      <WhyChooseUs />
      
      {/* Our Values Section */}
      <OurValues />
      
      {/* Testimonials Section */}
      <Testimonials />
    </div>
  );
}

