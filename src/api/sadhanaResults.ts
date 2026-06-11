import client from "./client";

export interface SadhanaResult {
  id: string;
  date: string; // yyyy-mm-dd
  up?: string; // hh:mm
  rn?: number; // total rounds
  en?: string; // end time of 16 rounds, hh:mm
  pb?: number; // Prabhupada books reading, minutes
  pl?: number; // Prabhupada lectures listening, minutes
  dw?: string; // rest time, hh:mm
  user: string; // user relation (ID)
  created: string; // RFC 3339
  updated: string; // RFC 3339
}

const RESULTS_COLLECTION = "dev_sadhanaResults";

export const createSadhanaResult = async (data: Omit<SadhanaResult, "id" | "created" | "updated">) => {
  return await client.collection(RESULTS_COLLECTION).create(data);
};

export const updateSadhanaResult = async (id: string, data: Partial<Omit<SadhanaResult, "id" | "created" | "updated" | "user">>) => {
  return await client.collection(RESULTS_COLLECTION).update(id, data);
};

export const getSadhanaResult = async (id: string) => {
  return await client.collection<SadhanaResult>(RESULTS_COLLECTION).getOne(id);
};

export const listSadhanaResults = async (userId: string, page = 1, perPage = 30) => {
  return await client.collection<SadhanaResult>(RESULTS_COLLECTION).getFullList({
    filter: `user.id = '${userId}'`,
    sort: '-date',
    page,
    perPage,
  });
};