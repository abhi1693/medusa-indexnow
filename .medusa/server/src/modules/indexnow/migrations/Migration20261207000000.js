"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20261207000000 = void 0;
const migrations_1 = require("@medusajs/framework/mikro-orm/migrations");
class Migration20261207000000 extends migrations_1.Migration {
    async up() {
        this.addSql('create table "indexnow_site" ("id" text primary key, "pages" text not null, "retry_at" timestamptz null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null)');
        this.addSql('create table "indexnow_change" ("id" text primary key, "site_id" text not null, "url" text not null, "subject" text null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null)');
        this.addSql('create index "IDX_indexnow_change_site_id" on "indexnow_change" ("site_id") where deleted_at is null');
        this.addSql('create index "IDX_indexnow_change_deleted_at" on "indexnow_change" ("deleted_at") where deleted_at is null');
        this.addSql('create index "IDX_indexnow_site_deleted_at" on "indexnow_site" ("deleted_at") where deleted_at is null');
    }
    async down() {
        this.addSql('drop table "indexnow_change"');
        this.addSql('drop table "indexnow_site"');
    }
}
exports.Migration20261207000000 = Migration20261207000000;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWlncmF0aW9uMjAyNjEyMDcwMDAwMDAuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9pbmRleG5vdy9taWdyYXRpb25zL01pZ3JhdGlvbjIwMjYxMjA3MDAwMDAwLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLHlFQUFvRTtBQUNwRSxNQUFhLHVCQUF3QixTQUFRLHNCQUFTO0lBQ3BELEtBQUssQ0FBQyxFQUFFO1FBQ04sSUFBSSxDQUFDLE1BQU0sQ0FDVCwyT0FBMk8sQ0FDNU8sQ0FBQTtRQUNELElBQUksQ0FBQyxNQUFNLENBQ1QsNFBBQTRQLENBQzdQLENBQUE7UUFDRCxJQUFJLENBQUMsTUFBTSxDQUNULHNHQUFzRyxDQUN2RyxDQUFBO1FBQ0QsSUFBSSxDQUFDLE1BQU0sQ0FDVCw0R0FBNEcsQ0FDN0csQ0FBQTtRQUNELElBQUksQ0FBQyxNQUFNLENBQ1Qsd0dBQXdHLENBQ3pHLENBQUE7SUFDSCxDQUFDO0lBQ0QsS0FBSyxDQUFDLElBQUk7UUFDUixJQUFJLENBQUMsTUFBTSxDQUFDLDhCQUE4QixDQUFDLENBQUE7UUFDM0MsSUFBSSxDQUFDLE1BQU0sQ0FBQyw0QkFBNEIsQ0FBQyxDQUFBO0lBQzNDLENBQUM7Q0FDRjtBQXRCRCwwREFzQkMifQ==