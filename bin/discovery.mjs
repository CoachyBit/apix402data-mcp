let discoveryExtensions = [];

export function declareDiscoveryExtension({ path, method, description }) {
  discoveryExtensions.push({ path, method, description });
}

export function getDiscoveryExtensions() {
  return discoveryExtensions;
}