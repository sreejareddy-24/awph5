
import React from 'react';

function DisplayValue(props) {
    return (
        <div>
            <h2>Name = {props.name}</h2>
            <h2>Roll No = {props.roll}</h2>
            <h2>Branch = {props.branch}</h2>
        </div>
    );
}

export default DisplayValue;
