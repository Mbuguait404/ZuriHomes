import { NotFoundView } from "@/components/layout/NotFoundView";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export default function RootNotFound() {
  return (<><SiteHeader /><main id="main"><NotFoundView /></main><SiteFooter /></>);
}
