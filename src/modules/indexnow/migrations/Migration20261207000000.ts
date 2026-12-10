import { Migration } from "@medusajs/framework/mikro-orm/migrations"
export class Migration20261207000000 extends Migration {
  async up(): Promise<void> {
    this.addSql(
      'create table "indexnow_settings" ("id" text primary key, "revision" integer not null, "updated_by" text null, "verified_at" timestamptz null, "data" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null)'
    )
    this.addSql(
      `insert into "indexnow_settings" ("id", "revision", "data") values ('default', 0, '{"enabled":false,"storefrontUrl":"","key":"","sitemapPath":"/sitemap.xml","submitExisting":false,"routes":{"product":"/products/","product_category":"/categories/","product_collection":"/collections/"}}')`
    )
    this.addSql(
      'create table "indexnow_site" ("id" text primary key, "pages" text not null, "retry_at" timestamptz null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null)'
    )
    this.addSql(
      'create table "indexnow_change" ("id" text primary key, "site_id" text not null, "url" text not null, "subject" text null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null)'
    )
    this.addSql(
      'create index "IDX_indexnow_change_site_id" on "indexnow_change" ("site_id") where deleted_at is null'
    )
    this.addSql(
      'create index "IDX_indexnow_change_deleted_at" on "indexnow_change" ("deleted_at") where deleted_at is null'
    )
    this.addSql(
      'create index "IDX_indexnow_site_deleted_at" on "indexnow_site" ("deleted_at") where deleted_at is null'
    )
  }
  async down(): Promise<void> {
    this.addSql('drop table "indexnow_settings"')
    this.addSql('drop table "indexnow_change"')
    this.addSql('drop table "indexnow_site"')
  }
}
