// @ts-check
// Model classes for Petstore API request/response bodies.
// Instantiate these and pass the instance to Playwright's `request` fixture
// (e.g. `data: newPet`) instead of building JSON by hand - see the
// "Data Modeling Rule (No Raw JSON)" requirement.

export class Category {
  constructor({ id = null, name = null } = {}) {
    this.id = id;
    this.name = name;
  }
}

export class Tag {
  constructor({ id = null, name = null } = {}) {
    this.id = id;
    this.name = name;
  }
}

export class Pet {
  constructor({
    id = null,
    name = null,
    category = null,
    photoUrls = null,
    tags = null,
    status = null,
  } = {}) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.photoUrls = photoUrls;
    this.tags = tags;
    this.status = status;
  }
}

export class BearerAuth {
  constructor({ token = null}) {
    this.token = token;
  }
}