

export const MyColor = {
  black: '#000',
  white: "#fff",
  ThemeColor : "#D82F8A",
  paidColor : "#ea680c",
  TomatoColor : "#ff5520"
}

export type Colors = {
  primary: string;
  secondary: string;
  tritery: string
};
const COLORS_LIGHT: Colors = {
  secondary: '#212427',
  primary: "#bc3a3c",
  tritery: '#cc2a36'
};

const COLORS_DARK: Colors = {
  secondary: '#F5F5F5',
  primary: '#212427',
  tritery: '#cc2a36'

};

enum COLOR_SCHEME {
  LIGHT = 'light',
  DARK = 'dark',
}
export const COLORS = {
  [COLOR_SCHEME.LIGHT]: COLORS_LIGHT,
  [COLOR_SCHEME.DARK]: COLORS_DARK,
};


export interface MD3Colors {
  primary: string;
  btns: string;
  tertiary: string;
  background: string;
  card: string;
  disabled: string;
  text: string;
  border: string;
  notification: string;
  progressBarFilled: string;
  todayProgressBarUnfilled: string;
  gamePlanProgressBarUnfilled: string;
  progressBarUnfilled: string;
  cardBackBackground: string;
  deckBar: string;
  twin: string;
  PrimaryBtnText: string;
  trash: string;
  fluid: string;
  surface: string;
  striped: string;
  textFieldBackground: string;
  descriptionText: string;
  outlinedBtn: string;
  stageBackground: string;
  createCardOptionBorder: string;
  lightBorder: string;
  darkBorder: string;
  borderTertiary: string;
  login_btn: string;
  existing_user_bordercolor: string;
  Tintcolor: string,
  loader: string;
  chat_color: string,
  blackColor: string
  paidColor: string
}

export interface MD3Theme {
  dark: boolean;
  colors: MD3Colors;
}

export const DarkTheme: MD3Theme = {
  dark: true,
  colors: {
    primary: "#bc3a3c",
    btns: "#98191e",
    tertiary: "#cc2a36",
    background: "#121212",
    disabled: "#444444",
    card: "#333333",
    text: "#ffffff",
    border: "#333333",
    notification: "#ff7043",
    progressBarFilled: "#45494c",
    todayProgressBarUnfilled: "#a56d6f",
    gamePlanProgressBarUnfilled: "#ffffffb3",
    progressBarUnfilled: "#FFDADA",
    cardBackBackground: "#FCEEEE",
    deckBar: "#24252c",
    twin: "#000",
    PrimaryBtnText: "#fff",
    trash: "#98191e",
    fluid: "#fff",
    surface: "#24252c",
    striped: "#3595e6",
    textFieldBackground: "#25252C",
    descriptionText: "#ffffff",
    outlinedBtn: "#ffffff",
    stageBackground: "#25252C",
    createCardOptionBorder: "#FFFFFF",
    lightBorder: "#89999",
    darkBorder: "#444444",
    borderTertiary: "#444444",
    login_btn: "#981A1E",
    existing_user_bordercolor: "#FFFFFF",
    Tintcolor: "#fff",
    loader: "#bc3a3c",
    chat_color: "#fff",
    blackColor: "#000",
    paidColor : "#ea680c",
  },
};

export const LightTheme: MD3Theme = {
  dark: false,
  colors: {
    primary: "#bc3a3c",
    btns: "#9999",
    tertiary: "#cc2a36",
    background: "#f4f4f4",
    disabled: "#e3e3e3",
    card: "#ffffff",
    text: "#fff",
    border: "#000",
    notification: "#f44336",
    progressBarFilled: "#45494c",
    todayProgressBarUnfilled: "#a56d6f",
    gamePlanProgressBarUnfilled: "#ffffffb3",
    progressBarUnfilled: "#FFDADA",
    cardBackBackground: "#FCEEEE",
    deckBar: "#f5f5f5",
    twin: "#fff",
    PrimaryBtnText: "#fff",
    trash: "#98191e",
    fluid: "#0000",
    surface: "#fff",
    textFieldBackground: "#f5f5f5",
    descriptionText: "#5B5757",
    outlinedBtn: "#000",
    striped: "#6a1b1e",
    stageBackground: "#FFEFEF",
    createCardOptionBorder: "rgba(216, 216, 216, 1)",
    lightBorder: "#D8D8D8",
    darkBorder: "transparent",
    borderTertiary: "#i787",
    login_btn: "#0009",
    existing_user_bordercolor: "#800000",
    Tintcolor: "#fff",
    loader: "#ff7043",
    chat_color: "#b6b6b6",
    blackColor: "#000",
    paidColor : "#ea680c",
  },
};


export const BrightTheme: MD3Theme = {
  dark: false,
  colors: {
    primary: "#fff",
    btns: "#9999",
    tertiary: "#fff",
    background: "gray",
    disabled: "#e3e3e3",
    card: "#ffffff",
    text: "#fff",
    border: "#000",
    notification: "#f44336",
    progressBarFilled: "#45494c",
    todayProgressBarUnfilled: "#a56d6f",
    gamePlanProgressBarUnfilled: "#ffffffb3",
    progressBarUnfilled: "#FFDADA",
    cardBackBackground: "#FCEEEE",
    deckBar: "#f5f5f5",
    twin: "#fff",
    PrimaryBtnText: "#fff",
    trash: "#98191e",
    fluid: "#0000",
    surface: "#fff",
    textFieldBackground: "#f5f5f5",
    descriptionText: "#5B5757",
    outlinedBtn: "#000",
    striped: "#6a1b1e",
    stageBackground: "#FFEFEF",
    createCardOptionBorder: "rgba(216, 216, 216, 1)",
    lightBorder: "#D8D8D8",
    darkBorder: "transparent",
    borderTertiary: "#i787",
    login_btn: "#0009",
    existing_user_bordercolor: "#800000",
    Tintcolor: "#fff",
    loader: "#bc3a3c",
    chat_color: "",
    blackColor: "#000",
    paidColor : "#ea680c",
  },
};