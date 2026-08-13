import { memo } from 'react';
import { Routes, Route } from "react-router-dom";
import { Homepage } from '../pages/Homepage';
import { MainView } from '../layout/MainView';
import { RecipePage } from '../pages/RecipePage';
import { AboutPage } from '../pages/AboutPage';
import { PopularRecipes } from '../pages/PopularRecipes';
import { RecipeSublist } from '../pages/RecipePage/RecipeSublist';
import { RecipeIngredientPage } from '../pages/RecipeIngredientPage';
import { RecipeDetailPage } from '../pages/RecipeDetailPage';
import { PantryPage } from '../pages/PantryPage';


export const MainRoute = memo(() => {
    return (
        <Routes>
            <Route
                path='/'
                element={
                    <MainView>
                        <Homepage />
                    </MainView>
                }
            />
            <Route
                path='/recipe-sublist/:slug'
                element={
                    <MainView>
                        <RecipeSublist />
                    </MainView>
                }
            />
            <Route
                path='/recipe-information/:slug/:id'
                element={
                    <MainView>
                        <RecipePage />
                    </MainView>
                }
            />
            <Route
                path='/recipe/:id'
                element={
                    <MainView>
                        <RecipeDetailPage />
                    </MainView>
                }
            />
            <Route
                path='/pantry'
                element={
                    <MainView>
                        <PantryPage />
                    </MainView>
                }
            />
            <Route
                path='/ingredients'
                element={
                    <MainView>
                        <RecipeIngredientPage />
                    </MainView>
                }
            />
            <Route
                path='/about'
                element={
                    <MainView>
                        <AboutPage />
                    </MainView>
                }
            />
            <Route
                path='/popular-recipes'
                element={
                    <MainView>
                        <PopularRecipes />
                    </MainView>
                }
            />

        </Routes>
    )
});

