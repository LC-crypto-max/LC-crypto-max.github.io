// Hexo formats dated permalinks in the build host's time zone.
// Keep them consistent with the blog's configured publication time zone.
if (hexo.config.timezone) process.env.TZ = hexo.config.timezone;
