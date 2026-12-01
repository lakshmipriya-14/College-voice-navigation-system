import { API_CONFIG } from "../config/appConfig";
import {
  CAMPUS_BUILDINGS,
  CAMPUS_DESTINATIONS,
  DESTINATION_CATEGORIES,
} from "../data/necMockData";
import { apiRequest } from "./apiClient";

const STOP_WORDS = new Set([
  "where",
  "is",
  "the",
  "a",
  "an",
  "to",
  "take",
  "me",
  "go",
  "find",
  "how",
  "can",
  "i",
  "get",
  "for",
  "of",
  "in",
  "at",
  "navigate",
  "directions",
  "location",
  "block",
  "please",
  "show",
  "tell",
]);

function extractSearchTokens(rawQuery) {
  return rawQuery
    .toLowerCase()
    .replace(/[^a-z0-9&\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

function scoreDestination(dest, fullQueryLower, tokens) {
  let score = 0;
  const name = dest.name.toLowerCase();
  const shortName = dest.shortName.toLowerCase();
  const building = dest.buildingName.toLowerCase();
  const description = dest.description.toLowerCase();
  const keywordList = dest.keywords.map((k) => k.toLowerCase());

  if (name.includes(fullQueryLower) || shortName.includes(fullQueryLower)) {
    score += 20;
  }

  for (const kw of keywordList) {
    if (fullQueryLower.includes(kw)) {
      score += 14;
    }
  }

  for (const token of tokens) {
    if (shortName === token || keywordList.includes(token)) {
      score += 12;
    } else if (name.includes(token) || shortName.includes(token)) {
      score += 8;
    } else if (keywordList.some((kw) => kw.includes(token))) {
      score += 6;
    } else if (building.includes(token) || description.includes(token)) {
      score += 3;
    }
  }

  return score;
}

export async function getCategories() {
  return {
    ok: true,
    data: DESTINATION_CATEGORIES,
    source: "mock",
  };
}

export async function getBuildings() {
  return {
    ok: true,
    data: CAMPUS_BUILDINGS,
    source: "mock",
  };
}

export async function getDestinations({
  category = "all",
  buildingId = "all",
  query = "",
} = {}) {
  const trimmed = query.trim().toLowerCase();
  const tokens = extractSearchTokens(trimmed);

  let results = CAMPUS_DESTINATIONS.filter((item) => {
    const matchesCategory = category === "all" || item.category === category;
    const matchesBuilding =
      buildingId === "all" || item.buildingId === buildingId;
    return matchesCategory && matchesBuilding;
  });

  if (trimmed) {
    results = results
      .map((item) => ({
        item,
        score: scoreDestination(item, trimmed, tokens),
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);
  }

  return {
    ok: true,
    data: results,
    source: "mock",
  };
}

export async function getDestinationById(destinationId) {
  const match = CAMPUS_DESTINATIONS.find((d) => d.id === destinationId) || null;
  if (!match) {
    return {
      ok: false,
      data: null,
      error: "Destination not found in campus directory.",
      source: "mock",
    };
  }
  const building =
    CAMPUS_BUILDINGS.find((b) => b.id === match.buildingId) || null;
  const nearby = CAMPUS_DESTINATIONS.filter(
    (d) => d.buildingId === match.buildingId && d.id !== match.id
  );

  return {
    ok: true,
    data: { destination: match, building, nearby },
    source: "mock",
  };
}

/**
 * Resolves a natural-language voice or text navigation query.
 * Uses the centralized mock directory first, and optionally queries the
 * configured FastAPI endpoint when backend integration is enabled.
 */
export async function searchNavigationQuery(rawQuery, { authToken = null } = {}) {
  const cleaned = rawQuery.trim();
  if (!cleaned) {
    return {
      ok: false,
      matches: [],
      topMatch: null,
      spokenSummary: "Please speak or enter a campus destination to search.",
      backendMessage: null,
      source: "mock",
      error: "Empty query.",
    };
  }

  const localRes = await getDestinations({ query: cleaned });
  const matches = localRes.data;
  const topMatch = matches[0] || null;

  let backendMessage = null;
  let source = "mock";

  if (!API_CONFIG.useMockData || API_CONFIG.enableBackendSupplement) {
    const remote = await apiRequest(API_CONFIG.endpoints.query, {
      params: { q: cleaned },
      authToken,
    });
    if (remote.ok && remote.data?.response) {
      backendMessage = remote.data.response;
      source = API_CONFIG.useMockData ? "mock+backend" : "backend";
    }
  }

  if (topMatch) {
    const firstStep = topMatch.stepsToReach[0] || "";
    const spokenSummary = `${topMatch.name} is located in ${topMatch.buildingName}, ${topMatch.floor}. ${firstStep}`;
    return {
      ok: true,
      matches,
      topMatch,
      spokenSummary,
      backendMessage,
      source,
      error: null,
    };
  }

  return {
    ok: true,
    matches: [],
    topMatch: null,
    spokenSummary:
      backendMessage ||
      `No exact match found for "${cleaned}". Try searching by department, office, or facility name such as CSE, Library, COE, or Placement Centre.`,
    backendMessage,
    source,
    error: null,
  };
}
