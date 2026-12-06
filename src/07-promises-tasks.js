function willYouMarryMe(isPositiveAnswer) {
  return new Promise((resolve, reject) => {
    if (typeof isPositiveAnswer !== 'boolean') {
      reject(new Error('Wrong parameter is passed! Ask her again.'));
    } else if (isPositiveAnswer) {
      resolve('Hooray!!! She said "Yes"!');
    } else {
      resolve('Oh no, she said "No".');
    }
  });
}

function processAllPromises(array) {
  return Promise.all(array);
}

function getFastestPromise(array) {
  return Promise.race(array);
}

function chainPromises(array, action) {
  return new Promise((resolve) => {
    const results = [];
    let completed = 0;

    if (array.length === 0) {
      resolve(undefined);
      return;
    }

    array.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((val) => {
          results[index] = { status: 'fulfilled', value: val };
        })
        .catch(() => {
          results[index] = { status: 'rejected' };
        })
        .finally(() => {
          completed += 1;
          if (completed === array.length) {
            const validValues = results
              .filter((item) => item.status === 'fulfilled')
              .map((item) => item.value);
            resolve(validValues.reduce(action));
          }
        });
    });
  });
}

module.exports = {
  willYouMarryMe,
  processAllPromises,
  getFastestPromise,
  chainPromises,
};
