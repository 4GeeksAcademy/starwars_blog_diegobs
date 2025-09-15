import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from "react-router-dom";

// index.css'
import './styles.css'

// components
import Navbar from './components/Navbar';
import Loading from './components/Loading';
import PeopleCard from './components/PeopleCard';
import FilmsCard from './components/FilmsCard';
import DetailedCard from './components/DetailedCard';
import PlanetsCard from './components/PlanetsCard';

function App() {

    return (
        <>
        <BrowserRouter>
            <Navbar />
                <Routes>
                    < Route path={"/"} element={
                        <>
                            <PeopleCard />
                            <FilmsCard />
                            <PlanetsCard />
                        </>
                        }
                    />
                    <Route path="/:resource/:id" element={<DetailedCard />} />
                </Routes>
        </BrowserRouter>
        </>
    )
}
export default App;