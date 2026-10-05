import React from 'react';

const SearchCard = () => {
    return (
        <div>
            <label>From</label>
            <select>Enter origin city</select>


            <label>To</label>
            <select>Enter destination city</select>


            <button>Search Buses</button>
        </div>
    );
};

export default SearchCard;