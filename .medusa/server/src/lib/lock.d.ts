import type { MedusaContainer } from "@medusajs/framework/types";
export declare function withSettingsLock<T>(scope: MedusaContainer, work: () => Promise<T>): Promise<T>;
