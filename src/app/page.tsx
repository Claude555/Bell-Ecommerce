import { HeroBanner } from '@/components/home/HeroBanner';
import { CategoryIcons } from '@/components/home/CategoryIcons';
import { FlashSale } from '@/components/home/FlashSale';
import { TodaysForYou } from '@/components/home/TodaysForYou';
import { BestSellingStore } from '@/components/home/BestSellingStore';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <HeroBanner />
      <CategoryIcons />
      <FlashSale />
      <TodaysForYou />
      <BestSellingStore />
    </div>
  );
}