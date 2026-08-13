import { createTheme } from '@fluentui/react';
import { webDarkTheme, webLightTheme } from '@fluentui/react-components';

export const lightTheme = webLightTheme;
export const darkTheme = webDarkTheme;

export const lightFTheme = createTheme({
  palette: {
    themePrimary: '#0078d4',
    themeLighterAlt: '#eff6fc',
    themeLighter: '#deecf9',
    themeLight: '#c7e0f4',
    themeTertiary: '#71afe5',
    themeSecondary: '#2b88d8',
    themeDarkAlt: '#106ebe',
    themeDark: '#005a9e',
    themeDarker: '#004578',
    neutralLighterAlt: '#faf9f8',
    neutralLighter: '#f3f2f1',
    neutralLight: '#edebe9',
    neutralQuaternaryAlt: '#e1dfdd',
    neutralQuaternary: '#d0d0d0',
    neutralTertiaryAlt: '#c8c6c4',
    neutralTertiary: '#a19f9d',
    neutralSecondary: '#605e5c',
    neutralSecondaryAlt: '#8a8886',
    neutralPrimaryAlt: '#3b3a39',
    neutralPrimary: '#323130',
    neutralDark: '#201f1e',
    black: '#000000',
    white: '#ffffff',
  },
});

export const darkFTheme = createTheme({
  palette: {
    themePrimary: '#55c4ff',
    themeLighterAlt: '#03080a',
    themeLighter: '#0d1f29',
    themeLight: '#193b4d',
    themeTertiary: '#327599',
    themeSecondary: '#4aace0',
    themeDarkAlt: '#65c9ff',
    themeDark: '#7dd2ff',
    themeDarker: '#9fdeff',
    neutralLighterAlt: '#323232',
    neutralLighter: '#3a3a3a',
    neutralLight: '#484848',
    neutralQuaternaryAlt: '#505050',
    neutralQuaternary: '#575757',
    neutralTertiaryAlt: '#747474',
    neutralTertiary: '#c8c8c8',
    neutralSecondary: '#d0d0d0',
    neutralSecondaryAlt: '#d0d0d0',
    neutralPrimaryAlt: '#dadada',
    neutralPrimary: '#ffffff',
    neutralDark: '#f4f4f4',
    black: '#f8f8f8',
    white: '#292929',
  },
});
