import createTheme from "@mui/material/styles/createTheme";
import {ThemeMode} from "../app/app-reducer.ts";

export const getThemeMode = (themeMode: ThemeMode) => createTheme({
    palette: {
        mode: themeMode,
        primary: {
            main: '#087EA4',
        },
    },
});
// const theme = createTheme({
//     palette: {
//         mode: themeMode,
//         primary: {
//             main: '#087EA4',
//         },
//     },
// })