export const getProxyOption = () => {
  const proxyUrl = [
    process.env.PROXY_URL,
    process.env.HTTPS_PROXY,
    process.env.HTTP_PROXY
  ]
    .map(value => value?.trim())
    .find(Boolean);

  if (!proxyUrl) return [];

  return ["--proxy", proxyUrl];
};
