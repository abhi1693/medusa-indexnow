"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261207000000 = void 0;
const migrations_1 = require("@medusajs/framework/mikro-orm/migrations");
class Migration20261207000000 extends migrations_1.Migration {
    async up() {
        this.addSql('create table "indexnow_settings" ("id" text primary key, "revision" integer not null, "updated_by" text null, "verified_at" timestamptz null, "data" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null)');
        this.addSql(`insert into "indexnow_settings" ("id", "revision", "data") values ('default', 0, '{"enabled":false,"storefrontUrl":"","key":"","sitemapPath":"/sitemap.xml","submitExisting":false,"routes":{"product":"/products/","product_category":"/categories/","product_collection":"/collections/"}}')`);
        this.addSql('create table "indexnow_site" ("id" text primary key, "pages" text not null, "retry_at" timestamptz null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null)');
        this.addSql('create table "indexnow_change" ("id" text primary key, "site_id" text not null, "url" text not null, "subject" text null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null)');
        this.addSql('create index "IDX_indexnow_change_site_id" on "indexnow_change" ("site_id") where deleted_at is null');
        this.addSql('create index "IDX_indexnow_change_deleted_at" on "indexnow_change" ("deleted_at") where deleted_at is null');
        this.addSql('create index "IDX_indexnow_site_deleted_at" on "indexnow_site" ("deleted_at") where deleted_at is null');
    }
    async down() {
        this.addSql('drop table "indexnow_settings"');
        this.addSql('drop table "indexnow_change"');
        this.addSql('drop table "indexnow_site"');
    }
}
exports.Migration20261207000000 = Migration20261207000000;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWlncmF0aW9uMjAyNjEyMDcwMDAwMDAuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9pbmRleG5vdy9taWdyYXRpb25zL01pZ3JhdGlvbjIwMjYxMjA3MDAwMDAwLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLHlFQUFvRTtBQUNwRSxNQUFhLHVCQUF3QixTQUFRLHNCQUFTO0lBQ3BELEtBQUssQ0FBQyxFQUFFO1FBQ04sSUFBSSxDQUFDLE1BQU0sQ0FDVCx1U0FBdVMsQ0FDeFMsQ0FBQTtRQUNELElBQUksQ0FBQyxNQUFNLENBQ1QsZ1NBQWdTLENBQ2pTLENBQUE7UUFDRCxJQUFJLENBQUMsTUFBTSxDQUNULDJPQUEyTyxDQUM1TyxDQUFBO1FBQ0QsSUFBSSxDQUFDLE1BQU0sQ0FDVCw0UEFBNFAsQ0FDN1AsQ0FBQTtRQUNELElBQUksQ0FBQyxNQUFNLENBQ1Qsc0dBQXNHLENBQ3ZHLENBQUE7UUFDRCxJQUFJLENBQUMsTUFBTSxDQUNULDRHQUE0RyxDQUM3RyxDQUFBO1FBQ0QsSUFBSSxDQUFDLE1BQU0sQ0FDVCx3R0FBd0csQ0FDekcsQ0FBQTtJQUNILENBQUM7SUFDRCxLQUFLLENBQUMsSUFBSTtRQUNSLElBQUksQ0FBQyxNQUFNLENBQUMsZ0NBQWdDLENBQUMsQ0FBQTtRQUM3QyxJQUFJLENBQUMsTUFBTSxDQUFDLDhCQUE4QixDQUFDLENBQUE7UUFDM0MsSUFBSSxDQUFDLE1BQU0sQ0FBQyw0QkFBNEIsQ0FBQyxDQUFBO0lBQzNDLENBQUM7Q0FDRjtBQTdCRCwwREE2QkMifQ==