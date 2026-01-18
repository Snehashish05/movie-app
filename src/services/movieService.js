const API_KEY = "f17199d4";
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(query) {
    const response = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&s=${query}`
    );
    return response.json();
}