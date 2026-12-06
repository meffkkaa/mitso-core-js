function getComposition(f, g) {
  return (x) => f(g(x));
}

function getPowerFunction(exponent) {
  return (x) => x ** exponent;
}

function getPolynom(...coeffs) {
  if (coeffs.length === 0) return null;
  return (x) => coeffs.reduce((acc, c, i) => acc + c * (x ** (coeffs.length - 1 - i)), 0);
}

function memoize(func) {
  let cached = false;
  let result;
  return (...args) => {
    if (!cached) {
      result = func(...args);
      cached = true;
    }
    return result;
  };
}

function retry(func, attempts) {
  return () => {
    let lastError;
    for (let i = 0; i < attempts; i += 1) {
      try {
        return func();
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError;
  };
}

function logger(func, logFunc) {
  return (...args) => {
    const argsStr = args.map((arg) => JSON.stringify(arg)).join(',');
    const callSignature = `${func.name}(${argsStr})`;
    logFunc(`${callSignature} starts`);
    const result = func(...args);
    logFunc(`${callSignature} ends`);
    return result;
  };
}

function partialUsingArguments(fn, ...args1) {
  return (...args2) => fn(...args1, ...args2);
}

function getIdGeneratorFunction(startFrom) {
  let current = startFrom;
  return () => {
    const val = current;
    current += 1;
    return val;
  };
}

module.exports = {
  getComposition,
  getPowerFunction,
  getPolynom,
  memoize,
  retry,
  logger,
  partialUsingArguments,
  getIdGeneratorFunction,
};
