function createCounter() {
  let count = 0;

  return {
    increment() {
      count += 1;
      return count;
    },
    reset() {
      count = 0;
      return count;
    },
  };
}

const closureCounter = createCounter();
const closureValue = document.querySelector('#closure-value');

document.querySelector('#closure-increment').addEventListener('click', () => {
  closureValue.value = String(closureCounter.increment());
});

document.querySelector('#closure-reset').addEventListener('click', () => {
  closureValue.value = String(closureCounter.reset());
});

const functionIifeCounter = (function () {
  let count = 0;
  return function () {
    count += 1;
    return count;
  };
})();

const arrowIifeCounter = (() => {
  let count = 0;
  return () => {
    count += 1;
    return count;
  };
})();

document
  .querySelector('#function-iife-increment')
  .addEventListener('click', () => {
    document.querySelector('#function-iife-value').value =
      String(functionIifeCounter());
  });

document
  .querySelector('#arrow-iife-increment')
  .addEventListener('click', () => {
    document.querySelector('#arrow-iife-value').value =
      String(arrowIifeCounter());
  });

function factorial(number) {
  if (number <= 1) return 1;
  return number * factorial(number - 1);
}

const factorialInput = document.querySelector('#factorial-input');
const factorialResult = document.querySelector('#factorial-result');

document.querySelector('#factorial-run').addEventListener('click', () => {
  if (!factorialInput.checkValidity()) {
    factorialInput.reportValidity();
    return;
  }

  const number = Number(factorialInput.value);
  factorialResult.value = `${number}! = ${factorial(number)}`;
});

function runWithCallback(callback) {
  window.setTimeout(callback, 500);
}

const callbackButton = document.querySelector('#callback-run');
const callbackResult = document.querySelector('#callback-result');

callbackButton.addEventListener('click', () => {
  callbackButton.disabled = true;
  callbackResult.value = 'Waiting for the callback…';
  runWithCallback(() => {
    callbackResult.value = 'The callback ran.';
    callbackButton.disabled = false;
  });
});

(async () => {
  const status = document.querySelector('#async-iife-status');
  const postList = document.querySelector('#async-iife-posts');

  try {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts?_limit=3'
    );
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}.`);
    }

    const posts = await response.json();
    posts.forEach((post) => {
      const item = document.createElement('li');
      item.textContent = `${post.id}. ${post.title}`;
      postList.append(item);
    });
    status.textContent = `Loaded ${posts.length} sample posts.`;
  } catch (error) {
    console.error('Could not load sample posts:', error);
    status.textContent =
      'The async IIFE ran, but the sample posts could not be loaded. Check your connection and try again.';
  }
})();
