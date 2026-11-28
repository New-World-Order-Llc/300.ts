import { createCase } from "./300";
import type { CaseInput, Program300Result } from "./300";

const REQUIRED_STRING_FIELDS = [
  "caseId",
  "citizenId",
  "submittedAt",
  "category",
] as const;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function assertCaseInputShape(input: unknown): asserts input is CaseInput {
  if (!isPlainRecord(input)) {
    throw new TypeError("Program 300 input must be a non-null, non-array object");
  }

  for (const key of REQUIRED_STRING_FIELDS) {
    if (typeof input[key] !== "string") {
      throw new TypeError(`Program 300 input field "${key}" must be a string`);
    }
  }

  if (!isPlainRecord(input["payload"])) {
    throw new TypeError(
      'Program 300 input field "payload" must be a non-null, non-array object',
    );
  }
}

export function runProgram300(input: CaseInput): Program300Result {
  assertCaseInputShape(input);
  return createCase(input);
}