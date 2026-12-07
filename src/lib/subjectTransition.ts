import type { Route } from './navigation';
import { subjectTransition } from './motion';

const parts = ['icon', 'title'] as const;
type Part = typeof parts[number];
type Placement = { bounds: DOMRect; fontSize: number };
export type SubjectPlacement = Partial<Record<Part, Placement>>;

export function sharedSubjectPart(id: string, part: Part) {
  return { 'data-shared-subject': id, 'data-shared-part': part };
}

function isDirectory(route: Route) {
  return route.area === 'materias' && !route.subjectId;
}

function visibleSubjectId(route: Route) {
  return route.area === 'materias' && !route.noteId ? route.subjectId : undefined;
}

export function sharedSubjectId(from: Route, to: Route) {
  if (isDirectory(from)) return visibleSubjectId(to);
  if (isDirectory(to)) return visibleSubjectId(from);
}

function findPart(id: string, part: Part) {
  return Array.from(document.querySelectorAll<HTMLElement>('[data-shared-part="' + part + '"]'))
    .find((element) => element.dataset.sharedSubject === id);
}

function placement(element: HTMLElement | undefined) {
  if (!element) return;
  const bounds = element.getBoundingClientRect();
  const headerBottom = document.querySelector('.workspace-header')?.getBoundingClientRect().bottom ?? 0;
  if (bounds.width && bounds.height && bounds.right > 0 && bounds.left < window.innerWidth &&
      bounds.bottom > headerBottom && bounds.top < window.innerHeight) {
    const { fontSize, transform } = getComputedStyle(element);
    const currentScale = transform === 'none' ? 1 : new DOMMatrixReadOnly(transform).a;
    return { bounds, fontSize: parseFloat(fontSize) * Math.abs(currentScale) };
  }
}

export function readSubjectPlacement(id: string): SubjectPlacement | undefined {
  const icon = placement(findPart(id, 'icon'));
  const title = placement(findPart(id, 'title'));
  if (icon || title) return { icon, title };
}

export function moveSharedSubject(id: string, source: SubjectPlacement) {
  const targets = parts.map((part) => {
    const element = findPart(id, part);
    return { part, element, from: source[part], to: placement(element) };
  });
  return targets.flatMap(({ part, element, from, to }) => {
    if (!element?.animate || !from || !to) return [];
    const x = from.bounds.left - to.bounds.left;
    const y = from.bounds.top - to.bounds.top;
    const scale = part === 'icon' ? from.bounds.width / to.bounds.width : from.fontSize / to.fontSize;
    if (Math.hypot(x, y) < 1 && Math.abs(scale - 1) < .01) return [];
    element.dataset.sharing = '';
    const animation = element.animate([
      { transform: `translate(${x}px, ${y}px) scale(${scale})` },
      { transform: 'translate(0px, 0px) scale(1)' },
    ], subjectTransition);
    const clear = () => delete element.dataset.sharing;
    animation.addEventListener('finish', clear, { once: true });
    animation.addEventListener('cancel', clear, { once: true });
    return [animation];
  });
}
