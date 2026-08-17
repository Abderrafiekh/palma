# Palma

Plants and clay from Casablanca ateliers. A frontend-only shop where filters are the homepage.

Portfolio piece by Abderrafiekh, freelance developer in Morocco.

## Problem

Most shop fronts treat merchandising as a collapsed sidebar. Mixed stock (living plants next to handmade pots) needs every facet on the first screen, and the URL should be shareable.

## Solution

A persistent filter rail (desktop left, mobile full-screen sheet), sticky dismissible chips, live counts, quick tags, search, and sorts including easiest care and pet-safe first. Query params are the source of truth. Product tags link back into a filtered catalogue.

## Filter features

- Facets: kind, light, water, size, pets, origin, material, stock, extras
- Multi-select with counts that respect other selected facets
- Sticky dismissible chips plus result count
- Quick tags: Pet-safe, Beginner, Sale, Hanging, New, Outdoor
- Sort: Featured, Newest, Price, Name, Easiest care, Pet-safe first
- Search across names and tags
- Shareable query params read on load and written on change
- Empty state with a designed Clear all
- Desktop left rail and 3-4 column grid; mobile 2-column grid plus filter sheet

## Stack

Vite, React, TypeScript, React Router, Tailwind CSS v4. Mock catalogue in src/data/products.ts. No backend.

## How to run

    npm i && npm run dev

Dev server binds 0.0.0.0:5174.

    npm run build

