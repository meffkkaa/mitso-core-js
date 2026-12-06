function Rectangle(width, height) {
  this.width = width;
  this.height = height;
  this.getArea = () => this.width * this.height;
}

function getJSON(obj) {
  return JSON.stringify(obj);
}

function fromJSON(proto, json) {
  return Object.assign(Object.create(proto), JSON.parse(json));
}

class CssSelector {
  constructor() {
    this.value = '';
    this.order = 0;
    this.hasElement = false;
    this.hasId = false;
    this.hasPseudoElement = false;
  }

  checkOrder(nextOrder) {
    if (this.order > nextOrder) {
      throw new Error(
        'Selector parts should be arranged in the following order: element, id, class, attribute, pseudo-class, pseudo-element',
      );
    }
    this.order = nextOrder;
  }

  element(value) {
    if (this.hasElement) {
      throw new Error(
        'Element, id and pseudo-element should not occur more then one time inside the selector',
      );
    }
    this.checkOrder(1);
    this.hasElement = true;
    this.value += value;
    return this;
  }

  id(value) {
    if (this.hasId) {
      throw new Error(
        'Element, id and pseudo-element should not occur more then one time inside the selector',
      );
    }
    this.checkOrder(2);
    this.hasId = true;
    this.value += `#${value}`;
    return this;
  }

  class(value) {
    this.checkOrder(3);
    this.value += `.${value}`;
    return this;
  }

  attr(value) {
    this.checkOrder(4);
    this.value += `[${value}]`;
    return this;
  }

  pseudoClass(value) {
    this.checkOrder(5);
    this.value += `:${value}`;
    return this;
  }

  pseudoElement(value) {
    if (this.hasPseudoElement) {
      throw new Error(
        'Element, id and pseudo-element should not occur more then one time inside the selector',
      );
    }
    this.checkOrder(6);
    this.hasPseudoElement = true;
    this.value += `::${value}`;
    return this;
  }

  combine(selector1, combinator, selector2) {
    this.value = `${selector1.stringify()} ${combinator} ${selector2.stringify()}`;
    return this;
  }

  stringify() {
    return this.value;
  }
}

const cssSelectorBuilder = {
  element(value) {
    return new CssSelector().element(value);
  },

  id(value) {
    return new CssSelector().id(value);
  },

  class(value) {
    return new CssSelector().class(value);
  },

  attr(value) {
    return new CssSelector().attr(value);
  },

  pseudoClass(value) {
    return new CssSelector().pseudoClass(value);
  },

  pseudoElement(value) {
    return new CssSelector().pseudoElement(value);
  },

  combine(selector1, combinator, selector2) {
    return new CssSelector().combine(selector1, combinator, selector2);
  },
};

module.exports = {
  Rectangle,
  getJSON,
  fromJSON,
  cssSelectorBuilder,
};
