import analytics from '@react-native-firebase/analytics';

export const userAnalyticsActionAuth = async (buttonName, triggeredBy, screenName,) => {
    await analytics().logEvent('ClickedByAuthUser', {
      triggeredBy: triggeredBy,
      screenName: screenName,
      buttonName: buttonName,
    });
};

export const userAnalyticsActionWithoutAuth = async (buttonName, triggeredBy, screenName,) => {
  await analytics().logEvent('ClickedByUser', {
    triggeredBy: triggeredBy,
    screenName: screenName,
    buttonName: buttonName,
  });
};


export const userAnalyticsLoginOrRegister = async (triggeredBy) => {
    await analytics().logEvent('UserLoginOrRegister', {
      triggeredBy: triggeredBy
    });
  }

  export const userAnalyticsCvTemplates = async (templateName, userId,) => {
    await analytics().logEvent('SelectCvTemplates', {
      userId: userId,
      templateName: templateName,
    });
  };

  export const userAnalyticsCvDownload = async (templateName, userId,) => {
    await analytics().logEvent('DownloadCvs', {
      userId: userId,
      templateName: templateName,
    });
  };

  export const userAnalyticsCvSave = async (templateName, userId,) => {
    await analytics().logEvent('SaveCvs', {
      userId: userId,
      templateName: templateName,
    });
  };
  

