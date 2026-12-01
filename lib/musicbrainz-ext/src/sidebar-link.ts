export type SidebarLink =
  | {id: string; text: string; url: string}
  | {id: string; text: string; disabled: true; title: string};

function createListItem(documentRef: Document, link: SidebarLink): HTMLLIElement {
  const listItem = documentRef.createElement('li');
  const element = (() => {
    if ('disabled' in link) {
      const strikethrough = documentRef.createElement('s');
      strikethrough.title = link.title;
      return strikethrough;
    }
    const anchor = documentRef.createElement('a');
    anchor.href = link.url;
    return anchor;
  })();
  element.id = link.id;
  element.textContent = link.text;
  listItem.appendChild(element);
  return listItem;
}

function createSeparator(documentRef: Document) {
  const listItem = documentRef.createElement('li');
  listItem.className = 'separator';
  listItem.role = 'separator';
  return listItem;
}

export function injectSidebarLinks(links: Array<SidebarLink>) {
  const sidebarLinks = document.querySelector<HTMLUListElement>('div#sidebar h2.editing + ul.links');
  if (!sidebarLinks) {
    console.debug('no sidebar links');
    return;
  }
  const firstListItem = sidebarLinks.querySelector<HTMLLIElement>('li');
  if (!firstListItem) {
    console.debug('sidebar links empty');
    return;
  }

  const missing = links.filter(link => !document.getElementById(link.id));
  if (missing.length > 0) {
    for (const link of missing) {
      sidebarLinks.insertBefore(createListItem(document, link), firstListItem);
    }
    sidebarLinks.insertBefore(createSeparator(document), firstListItem);
  }
}
