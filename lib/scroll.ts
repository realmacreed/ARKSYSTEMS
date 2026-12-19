export function navTo(id: string) {
  const behavior: ScrollBehavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  if (!id) { window.scrollTo({ top: 0, behavior }); return; }
  document.getElementById(id)?.scrollIntoView({ behavior });
}

/** Click handler for internal links: scroll to the section and keep the URL in step, no page load. */
export function goTo(e: { preventDefault(): void }, id: string) {
  e.preventDefault();
  navTo(id);
  history.pushState(null, "", "/" + id);
}

/** Hero shortcut: carry the visitor's choice into the contact form's "What do you need?" field, then go there. */
export function startProject(e: { preventDefault(): void }, need: string) {
  const field = document.getElementById("subject");
  if (field instanceof HTMLInputElement) field.value = need;
  goTo(e, "contact");
}
