import { createDynamicDetailRoute } from "@/lib/detail-route";
import { industryPages } from "@/content/detail-pages";

const route = createDynamicDetailRoute(industryPages);

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.default;
