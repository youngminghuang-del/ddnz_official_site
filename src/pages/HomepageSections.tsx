import Insights from '../components/Insights';
import Partners from '../components/Partners';
import HomeV2Preview from './HomeV2Preview';

export default function HomepageSections() {
  return <HomeV2Preview embedded beforeFinal={<><Insights /><Partners /></>} />;
}
