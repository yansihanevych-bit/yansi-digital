import { createDynamicDetailRoute } from "@/lib/detail-route";
import { marketingPages } from "@/content/detail-pages";

const route = createDynamicDetailRoute(marketingPages);

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.default;
