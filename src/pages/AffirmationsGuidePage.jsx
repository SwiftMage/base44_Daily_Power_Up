import SEO from "../components/SEO";
import AffirmationsGuide, {
  AFFIRMATIONS_TITLE, AFFIRMATIONS_DESCRIPTION, AFFIRMATIONS_ROUTE
} from "../components/AffirmationsGuide";
export default function AffirmationsGuidePage() {
  return (
    <>
      <SEO title={AFFIRMATIONS_TITLE} description={AFFIRMATIONS_DESCRIPTION}
        url={AFFIRMATIONS_ROUTE} type="article" />
      <AffirmationsGuide />
    </>
  );
}
