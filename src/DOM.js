export function appendToBody(tag, content, count) {
  for (let i = 0; i < count; i++) {
    const element = document.createElement(tag);
    element.textContent = content;
    document.body.appendChild(element);
  }
}

export function generateTree(childrenCount, level) {
  const root = document.createElement('div');
  root.classList.add('item_1');

  if (level > 1) {
    for (let i = 0; i < childrenCount; i++) {
      root.appendChild(createNode(childrenCount, level, 2));
    }
  }

  return root;
}

function createNode(childrenCount, level, currentLevel) {
  const node = document.createElement('div');
  node.classList.add('item_' + currentLevel);

  if (currentLevel < level) {
    for (let i = 0; i < childrenCount; i++) {
      node.appendChild(createNode(childrenCount, level, currentLevel + 1));
    }
  }

  return node;
}

export function replaceNodes() {
  const tree = generateTree(2, 3);
  const nodes = tree.querySelectorAll('.item_2');

  nodes.forEach((oldNode) => {
    const section = document.createElement('section');
    section.className = oldNode.className;

    while (oldNode.firstChild) {
      section.appendChild(oldNode.firstChild);
    }

    oldNode.replaceWith(section);
  });

  return tree;
}
