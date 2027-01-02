// يكمّل app.json ولا يستبدله: كل القيم الحالية (ومنها slug) تبقى كما هي.
module.exports = ({ config }) => {
  const projectId = process.env.EAS_PROJECT_ID;
  if (!projectId) return config;
  return {
    ...config,
    // غيّرها إلى "native-2" عند أي تعديل في Kotlin أو المكتبات الأصلية، ثم شغّل full.
    runtimeVersion: "native-1",
    updates: {
      ...config.updates,
      url: `https://u.expo.dev/${projectId}`,
      requestHeaders: { "expo-channel-name": "production" },
    },
    extra: { ...config.extra, eas: { ...config.extra?.eas, projectId } },
  };
};
