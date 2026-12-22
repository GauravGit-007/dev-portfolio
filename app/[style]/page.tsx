import { ConsoleHome } from '@/components/home/console-home';
import { RoadHome } from '@/components/home/road-home';
import { MotionHome } from '@/components/motion/home';
import { StyleId } from '@/lib/styles';

const homes = { console: ConsoleHome, road: RoadHome, motion: MotionHome, desktop: () => null };

export default function Home({ params }: { params: { style: StyleId } }) {
  const StyledHome = homes[params.style];
  return <StyledHome />;
}
