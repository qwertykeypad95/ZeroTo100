/**
 * Decorate the accordion block
 * @param {Element} block the accordion block
 */
export default function decorate(block) {
  // Get all accordion items (rows)
  const items = [...block.children];

  items.forEach((item) => {
    const cells = [...item.children];

    // First cell is the title/header
    const header = cells[0];
    header.classList.add('accordion-item-header');
    header.setAttribute('role', 'button');
    header.setAttribute('aria-expanded', 'false');
    header.setAttribute('tabindex', '0');

    // Second cell is the content/body
    const body = cells[1];
    body.classList.add('accordion-item-body');
    body.setAttribute('role', 'region');
    body.setAttribute('aria-hidden', 'true');

    // Wrap everything in an accordion item
    item.classList.add('accordion-item');

    // Add click handler to toggle
    header.addEventListener('click', () => {
      const isExpanded = header.getAttribute('aria-expanded') === 'true';

      // Toggle this item
      header.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
      body.setAttribute('aria-hidden', isExpanded ? 'true' : 'false');
    });

    // Add keyboard support (Enter and Space)
    header.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        header.click();
      }
    });
  });
}
