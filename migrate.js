const Database = require("better-sqlite3");
const { Client } = require("pg");

const sqlite = new Database(".tmp/data.db");

const pg = new Client({
  host: "127.0.0.1",
  port: 5432,
  database: "rxondeal",
  user: "rxondeal_user",
  password: "Awais984668",
});

async function migrate() {
  await pg.connect();
  console.log("✅ Connected to PostgreSQL");

  await pg.query("SET session_replication_role = replica;");

  // Step 1 - Re-insert pages with fixed timestamps
  console.log("\n📄 Fixing pages...");
  await pg.query(`TRUNCATE TABLE pages CASCADE`);

  const pages = sqlite.prepare("SELECT * FROM pages").all();
  let pageCount = 0;
  for (const row of pages) {
    try {
      await pg.query(
        `
        INSERT INTO pages (id, document_id, slug, created_at, updated_at, published_at, locale)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (id) DO UPDATE SET
          document_id = EXCLUDED.document_id,
          slug = EXCLUDED.slug,
          created_at = EXCLUDED.created_at,
          updated_at = EXCLUDED.updated_at,
          published_at = EXCLUDED.published_at,
          locale = EXCLUDED.locale
      `,
        [
          row.id,
          row.document_id,
          row.slug,
          row.created_at ? new Date(row.created_at).toISOString() : null,
          row.updated_at ? new Date(row.updated_at).toISOString() : null,
          row.published_at ? new Date(row.published_at).toISOString() : null,
          row.locale ?? null,
        ],
      );
      pageCount++;
    } catch (err) {
      console.log(
        `  ⚠️ Page ${row.id} (${row.slug}): ${err.message.split("\n")[0]}`,
      );
    }
  }
  console.log(`✅ pages: ${pageCount}/${pages.length} migrated`);

  // Step 2 - Re-insert pages_cmps
  console.log("\n🔗 Fixing pages_cmps...");
  await pg.query(`TRUNCATE TABLE pages_cmps CASCADE`);

  const cmps = sqlite.prepare("SELECT * FROM pages_cmps").all();
  let cmpCount = 0;
  for (const row of cmps) {
    try {
      await pg.query(
        `
        INSERT INTO pages_cmps (id, entity_id, cmp_id, component_type, field, "order")
        VALUES ($1, $2, $3, $4, $5, $6)
        ON CONFLICT (id) DO NOTHING
      `,
        [
          row.id,
          row.entity_id,
          row.cmp_id,
          row.component_type,
          row.field,
          row.order,
        ],
      );
      cmpCount++;
    } catch (err) {
      console.log(`  ⚠️ pages_cmps ${row.id}: ${err.message.split("\n")[0]}`);
    }
  }
  console.log(`✅ pages_cmps: ${cmpCount}/${cmps.length} migrated`);

  // Step 3 - Fix nav_items and footers timestamps
  console.log("\n🧭 Fixing nav_items...");
  await pg.query(`TRUNCATE TABLE nav_items CASCADE`);
  const navItems = sqlite.prepare("SELECT * FROM nav_items").all();
  let navCount = 0;
  for (const row of navItems) {
    try {
      await pg.query(
        `
        INSERT INTO nav_items (id, document_id, label, "order", created_at, updated_at, published_at, locale)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        ON CONFLICT (id) DO NOTHING
      `,
        [
          row.id,
          row.document_id,
          row.label,
          row.order,
          row.created_at ? new Date(row.created_at).toISOString() : null,
          row.updated_at ? new Date(row.updated_at).toISOString() : null,
          row.published_at ? new Date(row.published_at).toISOString() : null,
          row.locale ?? null,
        ],
      );
      navCount++;
    } catch (err) {
      console.log(`  ⚠️ nav_items ${row.id}: ${err.message.split("\n")[0]}`);
    }
  }
  console.log(`✅ nav_items: ${navCount}/${navItems.length} migrated`);

  console.log("\n🦶 Fixing footers...");
  await pg.query(`TRUNCATE TABLE footers CASCADE`);
  const footers = sqlite.prepare("SELECT * FROM footers").all();
  let footerCount = 0;
  for (const row of footers) {
    try {
      await pg.query(
        `
        INSERT INTO footers (id, document_id, created_at, updated_at, published_at, locale)
        VALUES ($1, $2, $3, $4, $5, $6)
        ON CONFLICT (id) DO NOTHING
      `,
        [
          row.id,
          row.document_id,
          row.created_at ? new Date(row.created_at).toISOString() : null,
          row.updated_at ? new Date(row.updated_at).toISOString() : null,
          row.published_at ? new Date(row.published_at).toISOString() : null,
          row.locale ?? null,
        ],
      );
      footerCount++;
    } catch (err) {
      console.log(`  ⚠️ footers ${row.id}: ${err.message.split("\n")[0]}`);
    }
  }
  console.log(`✅ footers: ${footerCount}/${footers.length} migrated`);

  // Reset sequences
  const seqResult = await pg.query(`
    SELECT sequence_name FROM information_schema.sequences
    WHERE sequence_schema = 'public'
  `);
  for (const { sequence_name } of seqResult.rows) {
    const tableName = sequence_name.replace(/_id_seq$/, "");
    try {
      await pg.query(
        `SELECT setval('${sequence_name}', COALESCE((SELECT MAX(id) FROM "${tableName}"), 1))`,
      );
    } catch {}
  }

  await pg.query("SET session_replication_role = DEFAULT;");
  await pg.end();
  console.log("\n🎉 Done! Restart Strapi now.");
}

migrate().catch(console.error);
