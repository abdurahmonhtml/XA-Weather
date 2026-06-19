export function formatUnixTime(unixTimestamp) {
  return new Date(unixTimestamp * 1000).toLocaleTimeString()
}
