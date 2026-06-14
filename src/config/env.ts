import Config from 'react-native-config';

export const env = {
  API_URL: Config.API_URL || 'https://api.example.com',
  APP_ENV: Config.APP_ENV || 'production',
  APP_NAME: Config.APP_NAME || 'Vibekeun',
};
