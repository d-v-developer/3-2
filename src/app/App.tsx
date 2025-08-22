import './App.css'
import {ThemeProvider} from '@mui/material/styles'
import {useAppSelector} from '../common/hooks/useAppSelector'
import CssBaseline from '@mui/material/CssBaseline'
import {Header} from '@/common/components/Header/Header'
import {selectThemeMode} from "@/app/app-selector.ts";
import {getThemeMode} from "@/common/theme.ts";
import {Main} from "@/app/Main.tsx";

export type Todolist = {
    id: string
    title: string
    filter: FilterValues
}

export type Task = {
    id: string
    title: string
    isDone: boolean
}

export type FilterValues = 'all' | 'active' | 'completed'

export type TasksState = Record<string, Task[]>

export const App = () => {

    const themeMode = useAppSelector(selectThemeMode)
    const theme = getThemeMode(themeMode)

    return (
        <ThemeProvider theme={theme}>
            <div className={'app'}>
                <CssBaseline/>
                <Header/>
                <Main />
            </div>
        </ThemeProvider>
    )
}
