// Twitter card reuses the OpenGraph image; Next falls back per-route only
// when this re-export is absent, so keep the two conventions in lockstep.
// `dynamic` must be declared here, not re-exported: Next reads route segment
// config off the route module itself.
export const dynamic = "force-static";
export { default, alt, size, contentType } from "./opengraph-image";
