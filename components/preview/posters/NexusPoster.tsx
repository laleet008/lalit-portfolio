import Image from "next/image";

/*
 * Screenshot of Nexus UI's hosted Storybook (Examples → Admin dashboard, addon
 * panel hidden) at the browser preview's 1280×800 viewport, captured at 2×.
 */
export function NexusPoster() {
  return (
    <div aria-hidden className="absolute inset-0">
      <Image src="/previews/nexus-ui.jpg" alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-top" />
    </div>
  );
}
