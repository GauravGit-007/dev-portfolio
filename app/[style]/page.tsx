import { AtlasHome } from '@/components/home/atlas-home';
import { ConsoleHome } from '@/components/home/console-home';
import { GazetteHome } from '@/components/home/gazette-home';
import { RoadHome } from '@/components/home/road-home';
import { StyleId } from '@/lib/styles';

const homes = { console: ConsoleHome, road: RoadHome, gazette: GazetteHome, atlas: AtlasHome };

export default function Home({ params }: { params: { style: StyleId } }) {
  const StyledHome = homes[params.style];
  return <StyledHome />;
}
