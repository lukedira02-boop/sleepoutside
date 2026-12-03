const items = document.querySelectorAll('#items li');
const details = document.querySelector('#item-details');

items.forEach((item) => {
  const { name, category, color } = item.dataset;
  console.log('Name:', name);
  console.log('Category:', category);
  console.log('Color:', color);

  item.querySelector('button').addEventListener('click', () => {
    const nameValue = document.createElement('p');
    nameValue.textContent = `Name: ${name}`;

    const categoryValue = document.createElement('p');
    categoryValue.textContent = `Category: ${category}`;

    const colorValue = document.createElement('p');
    colorValue.textContent = `Color: ${color}`;

    details.replaceChildren(
      document.querySelector('#item-details-title'),
      nameValue,
      categoryValue,
      colorValue
    );
  });
});
