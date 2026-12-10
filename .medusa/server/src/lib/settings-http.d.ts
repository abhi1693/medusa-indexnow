import type { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http";
export declare function staff(req: AuthenticatedMedusaRequest, res: MedusaResponse): boolean;
export declare function changeSettings(req: AuthenticatedMedusaRequest, res: MedusaResponse, action: "save" | "verify"): Promise<MedusaResponse>;
