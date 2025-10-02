import axios from 'axios';

const WEB_PLATFORM_API = 'https://web-platform-dash.dev/api/features';

export async function fetchWebPlatformData() {
  try {
    const response = await axios.get(WEB_PLATFORM_API);
    return response.data;
  } catch (error) {
    console.error('Error fetching Web Platform Dashboard data:', error);
    return null;
  }
}

let dynamicFeatureMap: Record<string, string> = {};

export async function updateDynamicFeatureMap(): Promise<void> {
  const remoteData = await fetchWebPlatformData();
  if (remoteData) {
    dynamicFeatureMap = remoteData.reduce((map: Record<string, string>, feature: any) => {
      map[feature.token] = feature.key; // Adapt to match API format
      return map;
    }, {});
  }
}

export function getDynamicFeatureMap() {
  return dynamicFeatureMap;
}