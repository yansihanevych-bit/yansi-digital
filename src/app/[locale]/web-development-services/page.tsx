import { createStaticDetailRoute } from "@/lib/detail-route";

const route = createStaticDetailRoute("web-development-services");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.default;
