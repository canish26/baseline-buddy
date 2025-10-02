"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchWebPlatformData = fetchWebPlatformData;
exports.updateDynamicFeatureMap = updateDynamicFeatureMap;
exports.getDynamicFeatureMap = getDynamicFeatureMap;
const axios_1 = __importDefault(require("axios"));
const WEB_PLATFORM_API = 'https://web-platform-dash.dev/api/features';
async function fetchWebPlatformData() {
    try {
        const response = await axios_1.default.get(WEB_PLATFORM_API);
        return response.data;
    }
    catch (error) {
        console.error('Error fetching Web Platform Dashboard data:', error);
        return null;
    }
}
let dynamicFeatureMap = {};
async function updateDynamicFeatureMap() {
    const remoteData = await fetchWebPlatformData();
    if (remoteData) {
        dynamicFeatureMap = remoteData.reduce((map, feature) => {
            map[feature.token] = feature.key; // Adapt to match API format
            return map;
        }, {});
    }
}
function getDynamicFeatureMap() {
    return dynamicFeatureMap;
}
