import type { Configuration } from "./config";
export declare class SubmissionError extends Error {
    readonly status: number;
    readonly retryAt: Date;
    constructor(status: number, retryAt: Date);
}
export declare function submit(config: Configuration, urls: string[], request?: typeof fetch): Promise<void>;
