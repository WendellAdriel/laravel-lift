---
layout: home

hero:
  name: Lift for Laravel PHP
  text: Take your Eloquent Models to the next level
  tagline: Describe casts, fillable fields, validation, relationships, and events with PHP attributes on typed public properties, right where your editor can see them.
  image:
    src: /hero.webp
    alt: Lift for Laravel PHP
  actions:
    - theme: brand
      text: Get started
      link: /getting-started/installation
    - theme: alt
      text: Overview
      link: /overview
    - theme: alt
      text: Attributes
      link: /attributes/cast

features:
  - title: Typed public properties
    details: Declare your columns as typed public properties, so your editor and static analysis know every field on the model.
  - title: Casts and fillable in place
    details: Put Cast and Fillable on the property they describe instead of keeping separate casts and fillable arrays in sync.
  - title: Validation on save
    details: Rules, CreateRules, and UpdateRules validate the model when it is created or updated.
  - title: Relationships as attributes
    details: Declare BelongsTo, HasMany, BelongsToMany, and the other relationships at the top of the class.
  - title: Watched and immutable properties
    details: Fire a specific event when a property changes with Watch, and lock values after creation with Immutable.
  - title: Still Eloquent
    details: Lift works through Eloquent events, so it fits into an existing app without replacing anything you already use.
---
