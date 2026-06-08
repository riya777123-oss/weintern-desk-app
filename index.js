import { registerRootComponent } from 'expo';
import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// This ensures that whether you load the app in Expo Go or in a native build,
// the environment finds the entry point correctly.
registerRootComponent(App);