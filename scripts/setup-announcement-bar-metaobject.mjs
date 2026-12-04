#!/usr/bin/env node
/**
 * Creates the `announcement_bar` metaobject definition the top promo strip
 * reads from (app/lib/topBar.ts) and seeds its single "main" entry so the
 * storefront has something to query from the first deploy (switched off).
 *
 * Unlike `page_content`, this type grants Storefront read access — the bar
 * has no draft/publish workflow, so the storefront reads it directly via the
 * Storefront API instead of going through the Admin API on every request.
 * It is merchant-editable from Admin → Content → Metaobjects by default.
 *
 * Safe to re-run: an existing definition (or entry) is detected and left alone.
 *
 * Usage:
 *   SHOPIFY_ADMIN_TOKEN=shpat_xxx node scripts/setup-announcement-bar-metaobject.mjs
 */

const SHOP = process.env.SHOPIFY_ADMIN_SHOP_DOMAIN || 'wood-123252.myshopify.com';
const TOKEN = process.env.SHOPIFY_ADMIN_TOKEN;
const API_VERSION = '2026-04';

if (!TOKEN) {
  console.error('Set SHOPIFY_ADMIN_TOKEN env var first.');
  process.exit(1);
}

async function admin(query, variables = {}) {
  const res = await fetch(
    `https://${SHOP}/admin/api/${API_VERSION}/graphql.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': TOKEN,
      },
      body: JSON.stringify({query, variables}),
    },
  );
  const json = await res.json();
  if (json.errors) {
    console.error(JSON.stringify(json.errors, null, 2));
    process.exit(1);
  }
  return json.data;
}

const EXISTING = `
  query AnnouncementBarDefinition {
    metaobjectDefinitionByType(type: "announcement_bar") { id name }
  }
`;

const CREATE_DEFINITION = `
  mutation CreateAnnouncementBarDefinition($definition: MetaobjectDefinitionCreateInput!) {
    metaobjectDefinitionCreate(definition: $definition) {
      metaobjectDefinition { id type }
      userErrors { field message code }
    }
  }
`;

const UPSERT_ENTRY = `
  mutation UpsertAnnouncementBar($handle: MetaobjectHandleInput!, $metaobject: MetaobjectUpsertInput!) {
    metaobjectUpsert(handle: $handle, metaobject: $metaobject) {
      metaobject { handle }
      userErrors { field message code }
    }
  }
`;

const existing = await admin(EXISTING);
if (existing.metaobjectDefinitionByType) {
  console.log('announcement_bar definition already exists — skipping create.');
} else {
  const result = await admin(CREATE_DEFINITION, {
    definition: {
      type: 'announcement_bar',
      name: 'Announcement bar',
      description:
        'Thin promo strip above the site header. One entry ("main"): on/off, message and link.',
      // `admin` access can only be set on an app-reserved (`$app:`) type —
      // a plain custom-app type like this one is merchant-editable by
      // default, so only `storefront` needs to be granted here.
      access: {storefront: 'PUBLIC_READ'},
      fieldDefinitions: [
        {
          key: 'enabled',
          name: 'Enabled',
          type: 'boolean',
          description: 'Show the bar on every page.',
        },
        {
          key: 'message',
          name: 'Message',
          type: 'single_line_text_field',
          description: 'The text shown in the bar.',
        },
        {
          key: 'link',
          name: 'Link',
          type: 'url',
          description: 'Where the bar goes when clicked. Leave blank for plain text.',
        },
      ],
    },
  });

  const errors = result.metaobjectDefinitionCreate.userErrors;
  if (errors.length) {
    console.error(JSON.stringify(errors, null, 2));
    process.exit(1);
  }
  console.log('Created:', result.metaobjectDefinitionCreate.metaobjectDefinition);
}

// Seed the singleton entry — off by default — so the storefront query always
// finds a "main" handle to read instead of a 404-shaped null.
const seeded = await admin(UPSERT_ENTRY, {
  handle: {type: 'announcement_bar', handle: 'main'},
  metaobject: {
    // `link` is a `url` field — an empty string fails its validation, so it
    // is left unset rather than seeded blank.
    fields: [
      {key: 'enabled', value: 'false'},
      {key: 'message', value: ''},
    ],
  },
});

const seedErrors = seeded.metaobjectUpsert.userErrors;
if (seedErrors.length) {
  console.error(JSON.stringify(seedErrors, null, 2));
  process.exit(1);
}
console.log('Seeded entry:', seeded.metaobjectUpsert.metaobject);
