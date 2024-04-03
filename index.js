/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import PdfView from './src/components/PdfView';
import SignIn from './src/components/auth/Signin';
import SignUp from './src/components/auth/Signup';
import AnalyticsCheck from './src/AnalyticsCheck';

import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);
