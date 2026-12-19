export function navTo(id: string) {
  const behavior: ScrollBehavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  if (!id) {
    window.scrollTo({ top: 0, behavior });
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    return;
  }
  const section = document.getElementById(id);
  if (!section) return;
  section.scrollIntoView({ behavior });
  // Keyboard focus moves with the view, so the next Tab carries on from the section and not from the link behind it.
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
}

/** Click handler for internal links: scroll to the section and keep the URL in step, no page load. */
export function goTo(e: { preventDefault(): void }, id: string) {
  e.preventDefault();
  navTo(id);
  history.pushState(null, "", "/" + id);
}

let lastFilled = "";

/** Carry the visitor's choice into the contact form's "What do you need?" field, then go there.
 *  It only fills an empty field or replaces an earlier choice, never something the visitor typed. */
export function startProject(e: { preventDefault(): void }, need: string) {
  const field = document.getElementById("subject");
  if (field instanceof HTMLInputElement && (!field.value.trim() || field.value === lastFilled)) {
    field.value = need;
    lastFilled = need;
  }
  goTo(e, "contact");
  // On a short screen the section heading would push the filled-in field out of view, so land on the form instead.
  const section = document.getElementById("contact");
  if (field && section && field.getBoundingClientRect().bottom - section.getBoundingClientRect().top > innerHeight) {
    field.closest("form")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
}
