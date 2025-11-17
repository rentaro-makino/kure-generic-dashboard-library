// src/scripts/api.js

const API_BASE_URL = 'https://api.expolis.cloud/opendata/t/kure/v1';
const API_TOKEN_HEADER = 'ecp-api-token';

async function fetchLibraryData(yearMonth, token) {
    const response = await fetch(`${API_BASE_URL}/library-2?year_month=${yearMonth}`, {
        method: 'GET',
        headers: {
            [API_TOKEN_HEADER]: token
        }
    });

    if (!response.ok) {
        throw new Error('Network response was not ok ' + response.statusText);
    }

    return await response.json();
}

async function postLibraryData(data, token) {
    const response = await fetch(`${API_BASE_URL}/library-2`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            [API_TOKEN_HEADER]: token
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error('Network response was not ok ' + response.statusText);
    }

    return await response.json();
}

export { fetchLibraryData, postLibraryData };