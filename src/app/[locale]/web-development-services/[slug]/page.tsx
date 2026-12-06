import { createDynamicDetailRoute } from "@/lib/detail-route";
import { platformPages } from "@/content/detail-pages";

const route = createDynamicDetailRoute(platformPages);

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.default;
