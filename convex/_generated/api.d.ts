/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";
import type * as analytics from "../analytics.js";
import type * as appointments from "../appointments.js";
import type * as auth from "../auth.js";
import type * as communications from "../communications.js";
import type * as demoData from "../demoData.js";
import type * as http from "../http.js";
import type * as insurance from "../insurance.js";
import type * as patients from "../patients.js";
import type * as practices from "../practices.js";
import type * as reports from "../reports.js";
import type * as router from "../router.js";
import type * as treatments from "../treatments.js";

/**
 * A utility for referencing Convex functions in your app's API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
declare const fullApi: ApiFromModules<{
  analytics: typeof analytics;
  appointments: typeof appointments;
  auth: typeof auth;
  communications: typeof communications;
  demoData: typeof demoData;
  http: typeof http;
  insurance: typeof insurance;
  patients: typeof patients;
  practices: typeof practices;
  reports: typeof reports;
  router: typeof router;
  treatments: typeof treatments;
}>;
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;
