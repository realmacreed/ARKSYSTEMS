import Home from "../page";
import { SECTIONS } from "@/lib/site";

// Each section has its own address (/services, /pricing, ...). The nav writes those into the address bar,
// so a refresh or a shared link asks the host for that file. Building one page per section means the
// address always exists, without relying on a rewrite rule at the host. Anything else stays a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SECTIONS.map(s => ({ section: s.id }));
}

export default Home;
